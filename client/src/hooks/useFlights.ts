import { useQuery } from '@tanstack/react-query';
import { flightService } from '@/services/flight.service';

export const useSearchFlights = (origin: string, destination: string, date: string) => {
  return useQuery({
    queryKey: ['flights', 'search', origin, destination, date],
    queryFn: () => flightService.search(origin, destination, date),
    enabled: !!origin && !!destination && !!date,
  });
};
