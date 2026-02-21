import { TopBar } from "../../components/layout/TopBar";
import { PageWrapper } from "../../components/layout/PageWrapper";
import { SignalCards } from "./SignalCards";
import { OpportunityRadar } from "./OpportunityRadar";

export function CommandCenter() {
  return (
    <>
      <TopBar
        title="Command Center"
        subtitle="Korea Green Data — 실시간 에너지 시장 신호"
      />
      <PageWrapper>
        <SignalCards />
        <OpportunityRadar />
      </PageWrapper>
    </>
  );
}
