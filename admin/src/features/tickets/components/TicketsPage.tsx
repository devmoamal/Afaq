import { TicketTable } from "@/features/tickets/components/TicketTable";
import { PageContainer } from "@/components/PageContainer";
import { PageHeader } from "@/components/PageHeader";

export function TicketsPage() {
  return (
    <PageContainer>
      <PageHeader title="Tickets" />
      <TicketTable />
    </PageContainer>
  );
}
