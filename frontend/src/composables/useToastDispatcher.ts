import Swal, { SweetAlertResult } from "sweetalert2";
import { IUseFetcherPayload, useFetcher } from "./useFetcher";
import { UseFetchReturn } from "@vueuse/core";

export const useToastDispatcher = async <TPayload, TBody>(
  fetcherPayload: IUseFetcherPayload<TBody>
): Promise<SweetAlertResult<UseFetchReturn<TPayload>>> => {
  if (fetcherPayload.toast[0] === "notToast") {
    const data = await useFetcher<TPayload, TBody>(fetcherPayload);
    return {
      isConfirmed: true,
      isDenied: false,
      isDismissed: false,
      value: data,
    };
  }
  return await Swal.fire({
    toast: true,
    ...(fetcherPayload.toast?.["1"] ?? {}),
    width: 260,
    customClass: {
      container: "position-absolute",
    },
    icon: "question",
    showCancelButton: true,
    showLoaderOnConfirm: true,
    preConfirm: async () => await useFetcher<TPayload, TBody>(fetcherPayload),
  });
};
