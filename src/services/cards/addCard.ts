import { apiFetch } from "@/lib/apiFetch.client";
import { extractErrorMessage } from "@/lib/handleApiError";
import { CardPayload, ICard } from "@/types/card";

export async function addCard(card: CardPayload): Promise<ICard | null> {
  const res = await apiFetch(`/api/cards/add-card`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(card),
  });

  if (!res.ok) {
    throw new Error(await extractErrorMessage(res, "Failed to add card"));
  }

  // A bodyless 201/204 must not read as a failure — the card was created, and
  // reporting an error here invites the user to submit a duplicate. The server
  // assigns the id, so there is no honest record to return; callers refetch.
  if (res.status === 204) return null;

  return (await res.json()) as ICard;
}
