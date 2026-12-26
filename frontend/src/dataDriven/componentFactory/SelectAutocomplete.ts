import { QIcon, QSelect, QSelectProps } from "quasar";
import { OmitProps, TQComps } from "../types/QComponents";
import { type Icon } from "@tabler/icons-vue";
import { h } from "vue";
import { matchingIconsProps } from "../matchProps";
import { dftProps, filter } from "../utilities/SelectAutt";

interface IExtendsProps {
  specifiedProps: {
    prependIcon?: Icon;
    appendIcon?: Icon;
    optionsValues: { label: string; value: string }[];
  };
  selectProps?: OmitProps<QSelectProps>;
}


export const SelectAutocomplete = ({
  specifiedProps,
  selectProps,
}: IExtendsProps): TQComps => {
  const { filterOptions, options } = filter(specifiedProps.optionsValues);
  return {
    type: "QSelect",
    def: {
      component: QSelect,
      props: {
        ...dftProps,
        ...selectProps,
        onFilter: filterOptions,
        get options() {
          return options.value;
        },
      },
      slots: {
        prepend:
          specifiedProps.prependIcon &&
          (() => [
            h(
              QIcon,
              {
                ...matchingIconsProps,
              },
              () =>
                h(specifiedProps.prependIcon!, {
                  class: "shadow-lg shadow-blue-500/30 rounded-full",
                })
            ),
          ]),
        append:
          specifiedProps.appendIcon &&
          (() => [
            h(
              QIcon,
              {
                ...matchingIconsProps,
              },
              () =>
                h(specifiedProps.appendIcon!, {
                  class: "shadow-lg shadow-blue-500/30 rounded-full",
                  size: 2,
                })
            ),
          ]),
      },
    },
  };
};
