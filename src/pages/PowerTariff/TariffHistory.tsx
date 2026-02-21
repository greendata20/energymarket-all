import { tariffEvents } from "../../data/powerTariff";
import { DataTable } from "../../components/ui/DataTable";
import type { Column } from "../../components/ui/DataTable";
import { Badge } from "../../components/ui/Badge";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { TrendBadge } from "../../components/ui/TrendBadge";
import type { TariffEvent } from "../../types";

const statusVariant: Record<string, "green" | "yellow" | "default"> = {
  "적용중": "green",
  "예정": "yellow",
  "만료": "default",
};

const columns: Column<TariffEvent>[] = [
  { key: "date", header: "일자", sortable: true },
  { key: "region", header: "지역" },
  { key: "type", header: "요금 유형" },
  {
    key: "prevRate",
    header: "이전 단가",
    align: "right",
    render: (row) => row.prevRate > 0 ? `${row.prevRate}` : "-",
  },
  {
    key: "newRate",
    header: "변경 단가",
    align: "right",
    render: (row) => row.newRate > 0 ? `${row.newRate}` : "-",
  },
  {
    key: "change",
    header: "변동",
    align: "right",
    sortable: true,
    render: (row) =>
      row.change !== 0 ? <TrendBadge value={row.change} /> : <span className="text-gray-500">-</span>,
  },
  {
    key: "status",
    header: "상태",
    align: "center",
    render: (row) => (
      <Badge variant={statusVariant[row.status] ?? "default"}>{row.status}</Badge>
    ),
  },
];

export function TariffHistory() {
  return (
    <div className="bg-surface-700 border border-surface-500 rounded-xl p-4">
      <SectionHeader title="요금 변경 이력" subtitle="계통한계가격 및 전력요금 조정 내역" />
      <DataTable
        data={tariffEvents}
        columns={columns}
        rowKey={(row) => row.id}
      />
    </div>
  );
}
