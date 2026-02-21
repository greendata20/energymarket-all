import type { PpaInputs, PpaOutputs } from "../types";

const CAPACITY_FACTOR = 0.18; // 18% for Korean solar
const HOURS_PER_YEAR = 8760;

export function calculatePpa(inputs: PpaInputs): PpaOutputs {
  const {
    capacity,
    contractYears,
    ppaRate,
    marketRate,
    escalationRate,
    capex,
    opex,
    discountRate,
    co2Factor,
  } = inputs;

  const annualGeneration = capacity * CAPACITY_FACTOR * HOURS_PER_YEAR; // MWh/year
  const annualGenerationGwh = annualGeneration / 1000;

  // LCOE = (CAPEX * capacity + OPEX * years) / (annualGeneration * years)
  const totalCapex = capex * capacity; // 억원
  const totalOpex = opex * contractYears; // 억원
  const totalGeneration = annualGeneration * contractYears; // MWh
  const lcoe = ((totalCapex + totalOpex) * 100_000_000) / totalGeneration; // 원/kWh

  let npv = -(totalCapex * 100_000_000); // initial investment in 원
  const annualSavingsArr: number[] = [];
  const cumulativeSavingsArr: number[] = [];
  let cumulative = 0;
  let paybackYears = contractYears;
  let paybackFound = false;

  for (let year = 1; year <= contractYears; year++) {
    const escalatedMarket = marketRate * Math.pow(1 + escalationRate / 100, year - 1);
    const savingsPerKwh = escalatedMarket - ppaRate; // 원/kWh
    const annualSavingsWon = savingsPerKwh * annualGeneration; // 원/year
    const annualSavingsEok = annualSavingsWon / 100_000_000; // 억원
    const opexEok = opex; // 억원/year

    const netSavings = annualSavingsEok - opexEok;
    annualSavingsArr.push(Math.round(netSavings * 10) / 10);

    cumulative += netSavings;
    cumulativeSavingsArr.push(Math.round(cumulative * 10) / 10);

    if (!paybackFound && cumulative >= totalCapex) {
      paybackYears = year;
      paybackFound = true;
    }

    // NPV
    npv += (netSavings * 100_000_000) / Math.pow(1 + discountRate / 100, year);
  }

  const npvEok = npv / 100_000_000;
  const totalSavings = cumulativeSavingsArr[cumulativeSavingsArr.length - 1] ?? 0;

  // IRR via binary search
  const irr = calculateIRR(totalCapex, annualSavingsArr);

  // CO2 reduction
  const co2Reduction = annualGenerationGwh * co2Factor * contractYears;

  return {
    npv: Math.round(npvEok * 10) / 10,
    irr: Math.round(irr * 10) / 10,
    lcoe: Math.round(lcoe * 10) / 10,
    paybackYears,
    totalSavings: Math.round(totalSavings * 10) / 10,
    co2Reduction: Math.round(co2Reduction),
    annualSavings: annualSavingsArr,
    cumulativeSavings: cumulativeSavingsArr,
  };
}

function calculateIRR(initialInvestment: number, cashFlows: number[]): number {
  let low = -50;
  let high = 200;

  for (let i = 0; i < 100; i++) {
    const mid = (low + high) / 2;
    const npv = -initialInvestment + cashFlows.reduce((acc, cf, idx) => {
      return acc + cf / Math.pow(1 + mid / 100, idx + 1);
    }, 0);

    if (Math.abs(npv) < 0.0001) break;
    if (npv > 0) low = mid;
    else high = mid;
  }

  return (low + high) / 2;
}
