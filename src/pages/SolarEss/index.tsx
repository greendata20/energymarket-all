import { TopBar } from "../../components/layout/TopBar";
import { PageWrapper } from "../../components/layout/PageWrapper";
import { RegionalStats } from "./RegionalStats";
import { InstallTrend } from "./InstallTrend";

export function SolarEss() {
  return (
    <>
      <TopBar title="Solar & ESS" subtitle="태양광·에너지저장장치 현황 분석" />
      <PageWrapper>
        <RegionalStats />
        <InstallTrend />
      </PageWrapper>
    </>
  );
}
