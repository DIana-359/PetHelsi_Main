import { getProfileSSR } from "@/services/auth/getProfile.server";
import { getDoctorProfileSSR } from "@/services/doctors/getDoctorProfile.server";
import { getQueryClient } from "@/lib/getQueryClient";
import { getServerToken } from "@/lib/getServerToken";
import { dehydrate } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryKeys";

export async function fetchIdentityAndDehydrate() {
  const queryClient = getQueryClient();

  // Must go through getServerToken: when the proxy has just refreshed, the
  // token lives on the x-auth-token header and the cookie is still absent.
  // Reading the cookie here rendered a signed-in vet as anonymous.
  const hasToken = Boolean(await getServerToken());

  const owner = await getProfileSSR();
  queryClient.setQueryData(queryKeys.profile, owner);

  const doctor = hasToken && !owner ? await getDoctorProfileSSR() : null;
  queryClient.setQueryData(queryKeys.doctorProfile, doctor);

  return { queryClient, owner, doctor, dehydratedState: dehydrate(queryClient) };
}
