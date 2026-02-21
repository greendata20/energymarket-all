import { TopBar } from "../../components/layout/TopBar";
import { PageWrapper } from "../../components/layout/PageWrapper";
import { SmpChart } from "./SmpChart";
import { TariffHistory } from "./TariffHistory";

export function PowerTariff() {
  return (
    <>
      <TopBar title="Power & Tariff" subtitle="전력시장 가격 및 요금 동향" />
      <PageWrapper>
        <SmpChart />
        <TariffHistory />
      </PageWrapper>
    </>
  );
}
