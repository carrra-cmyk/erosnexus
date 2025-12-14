import { useQuery } from "@tanstack/react-query";
import { listingsApi } from "@/lib/api";
import { LISTINGS } from "@/lib/dummy-data"; // Fallback data

export const useListing = (id: string) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["listing", id],
    queryFn: () => listingsApi.getById(id),
    // Use dummy data as initial data and fallback until the database is connected
    initialData: LISTINGS.find(l => l.id === id),
    staleTime: 1000 * 60 * 5,
  });

  // If the API call fails, we still return the dummy data to keep the UI functional.
  const listing = data || LISTINGS.find(l => l.id === id);

  return {
    listing,
    isLoading,
    error,
  };
};
