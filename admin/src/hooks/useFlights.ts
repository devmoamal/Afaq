import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { flightService } from '@/services/flight.service';

export const useFlights = () => {
  return useQuery({
    queryKey: ['adminFlights'],
    queryFn: flightService.getAll,
  });
};

export const useCreateFlight = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: flightService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminFlights'] });
    },
  });
};

export const useDeleteFlight = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: flightService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminFlights'] });
    },
  });
};
