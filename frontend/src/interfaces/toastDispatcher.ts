// import { UseFetchReturn } from "@vueuse/core";
// import { UseFetchReturn } from "@vueuse/core";
import { IHttpRequestState } from "./Http";
import { SweetAlertPosition } from "sweetalert2";


type IToastConfig= {
  text: string;
  target: string;
  position: SweetAlertPosition;
};
export type IToastDispatcher =
  | ({ useAsynToast: true } & { toast: IToastConfig })
  | ({ useAsynToast: false } & { toast?: never });


// export type IToastDispatcher =
//   | { useAsynToast: false; toast?: never } // Si es true, 'toast' no debe existir
//   | {
//       useAsynToast: true;
     
//     };

// fetcher?: () => Promise<UseFetchReturn<T>>;
export type ToastStatus = Pick<IHttpRequestState, "statusType">;
