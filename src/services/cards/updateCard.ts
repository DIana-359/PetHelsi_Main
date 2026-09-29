import { apiFetch } from "@/lib/apiFetch.client";
import { extractErrorMessage } from "@/lib/handleApiError";
import { CardPayload, ICard } from "@/types/card";

export async function updateCard(
  id: string,
  card: CardPayload,
): Promise<ICard> {
  const res = await apiFetch(`/api/cards/${id}/update-card`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(card),
  });

  if (!res.ok) {
    throw new Error(await extractErrorMessage(res, "Failed to update card"));
  }

  return (await res.json()) as ICard;
}
