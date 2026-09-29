import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCard } from "@/services/cards/deleteCard";
import { queryKeys } from "@/lib/queryKeys";

export function useDeleteCard() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteCard(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cards.all });
    },
  });
}
