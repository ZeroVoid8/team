import { h, VNode } from "vue";
import { type Path, useForm } from "vee-validate";
import type { TCreateDataDriven } from "@/dataDriven/types/createDataDriven";
import { yupErrors } from "@/validations/yupErrors";
import type { ObjectSchema } from "yup";
import { toTypedSchema } from "@vee-validate/yup";
import { factoryStyleClasses } from "@/dataDriven/style";

interface TQuasarFormArgs<T extends Record<string, any>> {
  validationSchema: ObjectSchema<{}, T, {}, "">;
  dataDriven: TCreateDataDriven<T>;
  setfieldClass?: string;
}

export const useQuasarForm = <TVal extends Record<string, any>>({
  validationSchema,
  dataDriven,
  setfieldClass,
}: TQuasarFormArgs<TVal>) => {
  const { defineField, handleSubmit, values, resetForm } = useForm<TVal>({
    validationSchema: toTypedSchema(validationSchema),
  });

  const components = (): VNode[] =>
    Object.entries(dataDriven).map(
      ([
        fieldPath,
        {
          def: { component, props, slots },
        },
      ]) => {
        const [model, error] = defineField(fieldPath as Path<TVal>, yupErrors);

        return h(
          "fieldset",
          {
            class: `${factoryStyleClasses.fieldSetClassDft + setfieldClass}`,
          },
          [
            h(
              "legend",
              { class: `${factoryStyleClasses.legendClassDft}` },
              fieldPath
            ),

            h(
              component,
              {
                modelValue: model.value,
                "onUpdate:modelValue": (value: typeof model.value) =>
                  (model.value = value),
                ...error.value,
                ...props,
                class:`${factoryStyleClasses.defaultClass}`,
              },
              { ...slots }
            ),
          ]
        );
      }
    );

  return {
    components,
    handleSubmit,
    resetForm,
    values,
  };
};
