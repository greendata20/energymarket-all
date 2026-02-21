import { useState } from "react";
import { TopBar } from "../../components/layout/TopBar";
import { PageWrapper } from "../../components/layout/PageWrapper";
import { PpaInputPanel } from "./PpaInputPanel";
import { PpaOutputPanel } from "./PpaOutputPanel";
import { defaultPpaInputs } from "../../data/ppa";
import { calculatePpa } from "../../lib/ppaCalculator";
import type { PpaInputs } from "../../types";

export function Ppa() {
  const [inputs, setInputs] = useState<PpaInputs>(defaultPpaInputs);
  const outputs = calculatePpa(inputs);

  return (
    <>
      <TopBar title="PPA & Procurement" subtitle="장기전력구매계약 경제성 분석" />
      <PageWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PpaInputPanel inputs={inputs} onChange={setInputs} />
          <PpaOutputPanel outputs={outputs} inputs={inputs} />
        </div>
      </PageWrapper>
    </>
  );
}
