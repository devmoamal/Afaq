export type Booking = {
  id: number;
  reference: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  createdAt: string;
  updatedAt: string;
};

export type PaginatedBookings = {
  data: Booking[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};
