import { Ref, ref } from "vue";
import { matchingProps } from "../matchProps";

// FILTER VALUES 
type TOptionsValues = { label: string; value: string }[];
type TFilterOptions = (
  inputValue: string,
  done: (call: () => void) => void
) => void;

export const filter = (
  optionsValues: TOptionsValues
): { options: Ref<TOptionsValues>; filterOptions: TFilterOptions } => {
  const options = ref<TOptionsValues>(optionsValues.slice(0, 3));
  const filterOptions: TFilterOptions = (inputValue, done) => {
    done(() =>
      inputValue === ""
        ? (options.value = optionsValues.slice(0, 5))
        : (options.value = optionsValues.filter((option) =>
            option.label.toLowerCase().includes(inputValue.toLowerCase())
          ))
    );
  };
  return {
    options,
    filterOptions,
  };
};

//PROPS VALUES
export const dftProps = {
  ...matchingProps,
  class: "text-white",
  hideDropdownIcon: true,
  optionsDense: true,
  mapOptions: true,
  emitValue: true,
  useChips: true,
  inputDebounce: 500,
};