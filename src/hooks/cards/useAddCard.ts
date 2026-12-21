import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCard } from "@/services/cards/addCard";
import { queryKeys } from "@/lib/queryKeys";

export function useAddCard() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCard,

    // Setting isPrimary clears the flag on every other card, so the whole
    // list goes stale — not just the card that was written.
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cards.all });
    },
  });
}
