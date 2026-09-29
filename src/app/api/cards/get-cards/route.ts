import { withAuth, backendFetch, forwardJson } from "@/lib/proxyHandler";

export const GET = withAuth(async ({ token }) => {
  const res = await backendFetch(`/v1/doctors/cards`, token, {
    cache: "no-store",
  });
  return forwardJson(res);
});
