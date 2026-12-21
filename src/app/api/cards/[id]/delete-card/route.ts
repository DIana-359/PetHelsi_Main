import { withAuth, backendFetch, forwardJson } from "@/lib/proxyHandler";

export const DELETE = withAuth<{ id: string }>(async ({ token, params }) => {
  const { id: cardId } = params;
  const res = await backendFetch(`/v1/doctors/cards/${cardId}`, token, {
    method: "DELETE",
  });
  return forwardJson(res);
});
