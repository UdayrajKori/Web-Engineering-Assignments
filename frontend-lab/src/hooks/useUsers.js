import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { fetchUsers, fetchUser, createUser } from "../api/users.js";

// Fetch all users
export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });
};

// Fetch a single user
export const useUser = (id) => {
  return useQuery({
    queryKey: ["users", id],
    queryFn: () => fetchUser(id),
    enabled: !!id,
  });
};

// Add a user
export const useAddUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });
};
