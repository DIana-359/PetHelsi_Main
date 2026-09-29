import { withAuth, backendFetch, forwardJson } from "@/lib/proxyHandler";

export const PUT = withAuth<{ id: string }>(async ({ token, req, params }) => {
  const { id: cardId } = params;
  const body = await req.json();
  const res = await backendFetch(`/v1/doctors/cards/${cardId}`, token, {
    method: "PUT",
    body: JSON.stringify(body),
  });
  return forwardJson(res);
});
