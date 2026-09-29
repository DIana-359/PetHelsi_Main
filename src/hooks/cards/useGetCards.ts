import { useQuery } from "@tanstack/react-query";
import { getCards } from "@/services/cards/getCards";
import { queryKeys } from "@/lib/queryKeys";
import { ICard } from "@/types/card";

export function useGetCards() {
  return useQuery<ICard[]>({
    queryKey: queryKeys.cards.all,
    queryFn: getCards,
  });
}
