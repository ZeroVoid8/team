import type { ExtractKeys } from "@/interfaces/CommonTypes";
import { HttpRequestState, IHttpRequestState } from "@/interfaces/Http";
import Swal, {
  type SweetAlertOptions,
  type SweetAlertResult,
} from "sweetalert2";

export const useToast = ({
  success,
  statusType,
  error,
  validationError,
}: IHttpRequestState): Promise<SweetAlertResult> | undefined => {
  const {
    [statusType]: toastBody,
  }: Record<ExtractKeys<typeof HttpRequestState>, SweetAlertOptions> = {
    ["error"]: { icon: "error", text: error?.message },
    ["success"]: { icon: "success", text: success?.message },
    ["validationError"]: {
      icon: "warning",
      text: validationError?.message[0],
    },
  };

  if (toastBody === undefined) return;

  return Swal.mixin({
    toast: true,
    position: "top",
    width: 270,
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    didOpen: (toast: HTMLElement) => {
      toast.addEventListener("mouseenter", Swal.stopTimer);
      toast.addEventListener("mouseleave", Swal.resumeTimer);
    },
  }).fire(toastBody);
};
