import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "@/lib/api";
import { User, Listing } from "@shared/schema";

// --- Fetch Hooks ---

export const useAdminUsers = () => {
  return useQuery<User[]>({
    queryKey: ["adminUsers"],
    queryFn: adminApi.getUsers,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const useAdminListings = () => {
  return useQuery<Listing[]>({
    queryKey: ["adminListings"],
    queryFn: adminApi.getListings,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// --- Mutation Hooks ---

export const useBanUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: adminApi.banUser,
    onSuccess: () => {
      // Invalidate and refetch the users list after a successful ban
      queryClient.invalidateQueries({ queryKey: ["adminUsers"] });
    },
  });
};

export const useApproveListing = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: adminApi.approveListing,
    onSuccess: () => {
      // Invalidate and refetch the listings list after a successful approval
      queryClient.invalidateQueries({ queryKey: ["adminListings"] });
    },
  });
};
