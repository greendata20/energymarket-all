import { TopBar } from "../../components/layout/TopBar";
import { PageWrapper } from "../../components/layout/PageWrapper";
import { OpportunityTable } from "./OpportunityTable";
import { TargetCompanyList } from "./TargetCompanyList";

export function Sales() {
  return (
    <>
      <TopBar title="Sales Intelligence" subtitle="영업 기회 분석 및 타겟 기업 관리" />
      <PageWrapper>
        <OpportunityTable />
        <TargetCompanyList />
      </PageWrapper>
    </>
  );
}
