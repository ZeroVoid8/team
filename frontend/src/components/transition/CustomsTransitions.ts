import { TransitionProps, computed } from "vue";

export type ExtractedTransitionProps = Pick<
  TransitionProps,
  | "enterActiveClass"
  | "enterFromClass"
  | "enterToClass"
  | "leaveActiveClass"
  | "leaveFromClass"
  | "leaveToClass"
  | "mode"
>;

export const FadeslideClasses: ExtractedTransitionProps = {
  enterActiveClass: "transition-all duration-500 ease-linear",
  enterFromClass: "opacity-0 -translate-y-2",
  enterToClass: "opacity-100",
  leaveActiveClass: "transition-all duration-500 ease-in-out",
  leaveFromClass: "opacity-100",
  leaveToClass: "opacity-0 -translate-y-2",
  mode: "out-in",
};

export const ZoomClasses: ExtractedTransitionProps = {
  enterActiveClass: "transition-transform duration-300",
  enterFromClass: "scale-105",
  enterToClass: "scale-100",
  leaveActiveClass: "transition-transform duration-300",
  leaveFromClass: "scale-100",
  leaveToClass: "scale-105",
  mode: "out-in",
};

export const ClippathClasses: ExtractedTransitionProps = {
  enterActiveClass: "transition-all duration-1000 ease-in relative",
  enterFromClass: "[clip-path:circle(0%)]",
  enterToClass: "[clip-path:circle(100%)]",
  leaveActiveClass: "absolute duration-[0.10s]",
  mode: "default",
};

export const ZoomFadeClasses: ExtractedTransitionProps = {
  enterActiveClass: "transition-transform duration-300",
  enterFromClass: "scale-105",
  enterToClass: "scale-100",
  leaveActiveClass: "transition-all duration-500 ease-in-out",
  leaveFromClass: "opacity-100",
  leaveToClass: "opacity-0 -translate-y-2",
  mode: "out-in",
};


// FILTER TRANSITIONA
export const filteredTransition = computed<Omit<ExtractedTransitionProps, "mode">>(
  () => {
    const  {mode, ...rest} = ZoomClasses;
    return rest;
  }
);