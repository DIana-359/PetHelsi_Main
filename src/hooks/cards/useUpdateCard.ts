import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCard } from "@/services/cards/updateCard";
import { queryKeys } from "@/lib/queryKeys";
import { CardPayload } from "@/types/card";

export function useUpdateCard() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, card }: { id: string; card: CardPayload }) =>
      updateCard(id, card),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cards.all });
    },
  });
}
