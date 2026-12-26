import { QIcon, QInput, type QInputProps } from "quasar";
import { type Icon } from "@tabler/icons-vue";
import { h } from "vue";
import type { OmitProps, TQComps } from "../types/QComponents";
import { matchingProps, matchingIconsProps } from "../matchProps";

interface IExtensionProps {
  specifiedProps?: {
    prependIcon?: Icon;
  };
  inputProps?: OmitProps<QInputProps>;
}

export const InputText = ({
  inputProps,
  specifiedProps,
}: IExtensionProps): TQComps => ({
  type: "QInput",
  def: {
    component: QInput,
    props: {
      type: "text",
      ...matchingProps,
      ...inputProps,
    },
    slots: {
      prepend:
        specifiedProps?.prependIcon &&
        (() => [
          h(
            QIcon,
            {
              ...matchingIconsProps,
            },
            () =>
              h(specifiedProps.prependIcon!, {
                class: "rounded-full",
              })
          ),
        ]),
    },
  },
});
