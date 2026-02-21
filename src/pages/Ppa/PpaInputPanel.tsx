import type { PpaInputs } from "../../types";

interface SliderFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
}

function SliderField({ label, value, min, max, step, unit, onChange }: SliderFieldProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between">
        <label className="text-xs text-gray-400">{label}</label>
        <span className="text-xs font-medium text-green-400 tabular-nums">
          {value.toLocaleString("ko-KR")}{unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 bg-surface-500 rounded-full appearance-none cursor-pointer accent-green-500"
      />
      <div className="flex justify-between text-[10px] text-gray-600">
        <span>{min}{unit}</span>
        <span>{max}{unit}</span>
      </div>
    </div>
  );
}

interface PpaInputPanelProps {
  inputs: PpaInputs;
  onChange: (inputs: PpaInputs) => void;
}

export function PpaInputPanel({ inputs, onChange }: PpaInputPanelProps) {
  const set = (key: keyof PpaInputs) => (v: number) => onChange({ ...inputs, [key]: v });

  return (
    <div className="bg-surface-700 border border-surface-500 rounded-xl p-4 space-y-4">
      <div>
        <h2 className="text-sm font-semibold text-gray-100">입력 조건</h2>
        <p className="text-xs text-gray-500">슬라이더를 조정하면 실시간 계산</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <SliderField label="설비 용량 (MW)" value={inputs.capacity} min={1} max={500} step={1} unit="MW" onChange={set("capacity")} />
        <SliderField label="계약 기간" value={inputs.contractYears} min={5} max={25} step={1} unit="년" onChange={set("contractYears")} />
        <SliderField label="PPA 단가" value={inputs.ppaRate} min={60} max={160} step={1} unit="원/kWh" onChange={set("ppaRate")} />
        <SliderField label="현행 시장 단가" value={inputs.marketRate} min={80} max={200} step={1} unit="원/kWh" onChange={set("marketRate")} />
        <SliderField label="연간 에스컬레이션" value={inputs.escalationRate} min={0} max={5} step={0.1} unit="%" onChange={set("escalationRate")} />
        <SliderField label="CAPEX (억원/MW)" value={inputs.capex} min={5} max={25} step={0.5} unit="억원" onChange={set("capex")} />
        <SliderField label="OPEX (억원/년)" value={inputs.opex} min={0.1} max={3} step={0.1} unit="억원" onChange={set("opex")} />
        <SliderField label="할인율" value={inputs.discountRate} min={2} max={10} step={0.1} unit="%" onChange={set("discountRate")} />
        <SliderField label="탄소배출계수" value={inputs.co2Factor} min={0.3} max={0.7} step={0.001} unit="tCO₂/MWh" onChange={set("co2Factor")} />
      </div>
    </div>
  );
}
