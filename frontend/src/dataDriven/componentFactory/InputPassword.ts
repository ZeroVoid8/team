import { QIcon, QInput, QInputProps } from 'quasar';
import {
  type Icon,
  IconEye,
  IconEyeOff,
} from '@tabler/icons-vue';
import { h, ref } from 'vue';
import { OmitProps, TQComps } from '../types/QComponents';
import { matchingProps, matchingIconsProps } from '../matchProps';

interface IExtensionProps {
  specifiedProps?:{
    prependIcon?: Icon;
  },
  inputProps?: OmitProps<QInputProps>
}

export const InputPassword = ({
specifiedProps,
inputProps
}: IExtensionProps = {}): TQComps => {
  const isPwd = ref<boolean>(true);
  return {
    type: 'QInput',
    def: {
      component: QInput,
      props: {
        ...matchingProps,
        ...inputProps,
        get type() {
          return isPwd.value ? 'password' : 'text';
        },
      },
      slots: {
        prepend: specifiedProps?.prependIcon && ( () => [
          h(
            QIcon,
            {
              ...matchingIconsProps,
            },
            () =>
              h(specifiedProps.prependIcon!, {
                class: 'rounded-full',
              })
          ),
        ]),
        append: () => [
          h(
            QIcon,
            {
              ...matchingIconsProps,
              onClick: ()=> (isPwd.value = !isPwd.value),
            },
            () =>
              h(isPwd.value ? IconEyeOff : IconEye, {
                class: 'rounded-full',
              })
          ),
        ],
      },
    },
  };
};
