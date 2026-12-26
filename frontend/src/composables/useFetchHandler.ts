import { UseFetchReturn } from "@vueuse/core";
import { queryClient } from "@/main";
// import { useToast } from './useToast';
import { getPath } from "@/tools/getPath";
import { TEndpointNames, TPathApi } from "@/interfaces/Api";
import { IHttpRequestState } from "@/interfaces/Http";
// import { ISocketEvent } from "@/interfaces/Sockets";
import { useToastDispatcher } from "./useToastDispatcher";
import { SweetAlertResult, SweetAlertPosition } from "sweetalert2";

export type TConfigToast =
  | {
      toast: "useToast";
      toastOptions: {
        text: string;
        position: SweetAlertPosition;
        target: `#${string}`;
      };
    }
  | { toast: "notToast" };

type TQueryConfig<TPathName, TPathValue, TBody> = {
  pathName: TPathName;
  pathValue: TPathValue;
  // socketEvent?: TSocketEvent;
  body: TBody;
};

export const useFetchHandler =
  <TData = unknown, TBody = unknown>() =>
  async <
    isToast extends TConfigToast["toast"],
    TPathName extends TPathApi,
    TPathValue extends TEndpointNames<TPathName>
  >(
    cache: { useCache: boolean } = { useCache: false },
    reqPayload: { fetchOpts: TQueryConfig<TPathName, TPathValue, TBody> },
    ...toastPayload: Extract<TConfigToast, {toast: isToast}> extends {
      toastOptions: infer TOptions
    }
    ? [isToast, TOptions]
    :[isToast]
  ): Promise<SweetAlertResult<UseFetchReturn<TData>>> => {
    const { path, method } = getPath(
      reqPayload.fetchOpts.pathName,
      reqPayload.fetchOpts.pathValue
    );

    const pathQuery = `/api/${path}`;

    return await queryClient
      .fetchQuery<SweetAlertResult<UseFetchReturn<TData>>, IHttpRequestState>({
        ...(cache.useCache && {
          staleTime: 1000 * 60 * 5,
          gcTime: 1000 * 60 * 10,
        }),
        queryKey: [pathQuery, reqPayload.fetchOpts.body],
        queryFn: async () =>
          await useToastDispatcher<TData, TBody>({
            body: reqPayload.fetchOpts.body,
            method,
            pathQuery,
            toast: toastPayload,
          }),
      })
      // .then((response) => {
      //   return response;
      // });
  };
