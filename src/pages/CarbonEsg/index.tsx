import { TopBar } from "../../components/layout/TopBar";
import { PageWrapper } from "../../components/layout/PageWrapper";
import { KauChart } from "./KauChart";
import { EsgCalendar } from "./EsgCalendar";

export function CarbonEsg() {
  return (
    <>
      <TopBar title="Carbon & ESG" subtitle="탄소배출권 시장 및 ESG 일정 관리" />
      <PageWrapper>
        <KauChart />
        <EsgCalendar />
      </PageWrapper>
    </>
  );
}
