import {
  QInput,
  QInputProps,
  QInputSlots,
  QSelect,
  QSelectProps,
  QSelectSlots,
  QCheckbox,
  QCheckboxProps,
  QCheckboxSlots,
  ComponentConstructor,
} from "quasar";
import type { PartialDeep } from "@/interfaces/PartialDeep";
import { VNode } from "vue";

export type OmitProps<TOmit> = Omit<
  TOmit,
  "modelValue" | "label" | "labelSlot" | "labelColor" | "stackLabel"
>;

type ComponentDef<C, P, S = () => VNode> = {
  component: ComponentConstructor<C> | C;
  props: OmitProps<P>;
  slots?: PartialDeep<S>;
};
export type TQComps =
  | { type: "QInput"; def: ComponentDef<QInput, QInputProps, QInputSlots> }
  | { type: "QSelect"; def: ComponentDef<QSelect, QSelectProps, QSelectSlots> }
  | {
      type: "QCheckbox";
      def: ComponentDef<QCheckbox, QCheckboxProps, QCheckboxSlots>;
    };
