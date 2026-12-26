import { TCreateDataDriven } from "../types/createDataDriven";
import {
  IconFlagPin,
  IconMail,
  IconLock,
  IconId,
  IconIdBadge2,
  IconDeviceMobile,
  IconUserStar,
  IconArrowBigDownLine,
  IconServer,
} from "@tabler/icons-vue";
import {
  characterClasses,
  type ICreatePlayerAccount,
  type ICreatePlayerUserAccount,
} from "@/interfaces/Players";
import { InputText } from "../componentFactory/InputText";
import { InputPassword } from "../componentFactory/InputPassword";
import { SelectAutocomplete } from "../componentFactory/SelectAutocomplete";
import { Countries } from "@/interfaces/Auth";

export const PLAYER_USER_ACCOUNT_MODEL: TCreateDataDriven<ICreatePlayerUserAccount> =
  {
    country: {
      ...SelectAutocomplete({
        specifiedProps: {
          prependIcon: IconFlagPin,
          optionsValues: Countries,
        },
        selectProps: { hint: "Latin American countries.", useInput: true },
      }),
    },
    name: {
      ...InputText({
        specifiedProps: { prependIcon: IconId },
        inputProps: { maxlength: 10 },
      }),
    },
    server: {
      ...SelectAutocomplete({
        specifiedProps: {
          prependIcon: IconServer,
          appendIcon: IconArrowBigDownLine,
          optionsValues: [
            { label: "Master", value: "Master" },
            { label: "Valhalla", value: "Valhalla" },
            { label: "Heroes", value: "Heroes" },
          ],
        },
        selectProps: { hint: "Servers available." },
      }),
    },
    phone: {
      ...InputText({
        specifiedProps: { prependIcon: IconDeviceMobile },
        inputProps: {
          fillMask: true,
          mask: "(+##) ### - ### - ####",
        },
      }),
    },
    email: {
      ...InputText({ specifiedProps: { prependIcon: IconMail } }),
    },
    password: {
      ...InputPassword({
        specifiedProps: { prependIcon: IconLock },
        inputProps: { maxlength: 20 },
      }),
    },
  };

export const PLAYER_ACCOUNT_MODEL: TCreateDataDriven<ICreatePlayerAccount> = {
  ctr: {
    ...SelectAutocomplete({
      specifiedProps: {
        prependIcon: IconUserStar,
        appendIcon: IconArrowBigDownLine,
        optionsValues: characterClasses,
      },
      selectProps: {
        hint: "Character classes.",
        useInput: true,
      },
    }),
  },
  nick: {
    ...InputText({
      specifiedProps: { prependIcon: IconIdBadge2 },
      inputProps: { maxlength: 10 },
    }),
  },
};
