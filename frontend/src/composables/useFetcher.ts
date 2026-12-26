import { useFetch, UseFetchReturn } from "@vueuse/core";
import { storeToRefs } from "pinia";
import { RequestMethods } from "@/interfaces/Api";
import { useAuthStore } from "@/stores/Auth-store";
import { IHttpRequestState } from "@/interfaces/Http";
import { TConfigToast } from "./useFetchHandler";

type isToast = TConfigToast["toast"];
export interface IUseFetcherPayload<TBody = unknown> {
  pathQuery: string;
  method: RequestMethods;
  body: TBody;
  toast: [isToast, unknown] | [isToast];
}

export const useFetcher = async <TData, TBody>({
  pathQuery,
  method,
  body,
}: IUseFetcherPayload<TBody>): Promise<UseFetchReturn<TData>> => {
  const authStore = useAuthStore();
  const { token } = storeToRefs(authStore);
  return await useFetch<TData>(pathQuery, {
    timeout: 10000,
    beforeFetch: () => ({
      options: {
        // referrerPolicy: 'no-referrer',
        // priority,
        // credentials: 'include',
        method,
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token.value?.token}`,
        },
        ...(["POST", "PUT", "DELETE"].includes(method) && {
          body: JSON.stringify(body),
        }),
      },
    }),
    onFetchError: (ctx: { data: IHttpRequestState }) => ctx.data,
  }).json();
};
