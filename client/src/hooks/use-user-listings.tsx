import { useQuery } from "@tanstack/react-query";
import { listingsApi } from "@/lib/api";
import { LISTINGS } from "@/lib/dummy-data"; // Fallback data

// Note: The backend API currently only has a generic getAll endpoint.
// For the dashboard, we will temporarily filter the results on the client side
// until a dedicated protected endpoint (e.g., /api/listings/my) is implemented.

export const useUserListings = (userId: string) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["userListings", userId],
    queryFn: listingsApi.getAll, // Fetches all listings
    // Use dummy data as initial data and fallback
    initialData: LISTINGS.filter(l => l.user_id === userId),
    staleTime: 1000 * 60 * 5,
  });

  // Client-side filtering for the dashboard until a dedicated API endpoint is built
  const userListings = (data || LISTINGS).filter((listing: any) => listing.user_id === userId);

  return {
    userListings,
    isLoading,
    error,
  };
};
