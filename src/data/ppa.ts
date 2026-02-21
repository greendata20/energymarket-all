import type { PpaInputs } from "../types";

export const defaultPpaInputs: PpaInputs = {
  capacity: 50,          // MW
  contractYears: 20,
  ppaRate: 110,          // 원/kWh
  marketRate: 145,       // 원/kWh
  escalationRate: 2.5,   // % per year
  capex: 12,             // 억원/MW
  opex: 0.8,             // 억원/year
  discountRate: 5.0,     // %
  co2Factor: 0.459,      // tCO2/MWh (Korean grid factor 2024)
};
