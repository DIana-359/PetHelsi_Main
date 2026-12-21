import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOwnerAvatar } from "@/services/owners/updateOwnerAvatar";
import { queryKeys } from "@/lib/queryKeys";

export function useUpdateOwnerAvatar() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => updateOwnerAvatar(file),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.profile });
    },
  });
}
