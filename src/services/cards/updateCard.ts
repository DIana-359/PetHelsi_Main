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

  // forwardJson passes a 204 through with no body, so parsing it unguarded
  // would turn a successful write into a failure.
  if (res.status === 204) return card as ICard;

  return (await res.json()) as ICard;
}
