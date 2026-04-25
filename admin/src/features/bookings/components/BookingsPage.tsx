import { BookingTable } from "@/features/bookings/components/BookingTable";
import { PageContainer } from "@/components/PageContainer";
import { PageHeader } from "@/components/PageHeader";

export function BookingsPage() {
  return (
    <PageContainer>
      <PageHeader title="Bookings" />
      <BookingTable />
    </PageContainer>
  );
}
