import type { TSignin } from "@/interfaces/Signin";
import { type TCreateDataDriven } from "../types/createDataDriven";
import {
  IconUserSquareRounded,
  IconLockSquareRounded,
} from "@tabler/icons-vue";
import { InputPassword } from "../componentFactory/InputPassword";
import { InputText } from "../componentFactory/InputText";

export const SIGNIN_MODEL: TCreateDataDriven<TSignin> = {
  email: {
    ...InputText({ specifiedProps: { prependIcon: IconUserSquareRounded } }),
  },
  password: {
    ...InputPassword({
      specifiedProps: { prependIcon: IconLockSquareRounded },
    }),
  },
};
