import { useQuery } from "@tanstack/react-query";
import { listingsApi } from "@/lib/api";
import { LISTINGS } from "@/lib/dummy-data"; // Fallback data

export const useListings = (filters: Record<string, string> = {}) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["listings", filters],
    queryFn: () => listingsApi.getAll(filters),
    // Use dummy data as initial data and fallback until the database is connected
    initialData: LISTINGS,
    placeholderData: LISTINGS,
    // Keep data fresh for 5 minutes
    staleTime: 1000 * 60 * 5,
  });

  // If the API call fails (e.g., server is down or returns an error),
  // we still return the dummy data to keep the UI functional.
  // Once the database is connected, the query will succeed and return real data.
  const listings = data && data.length > 0 ? data : LISTINGS;

  return {
    listings,
    isLoading,
    error,
  };
};
