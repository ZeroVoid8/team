import { useEventBus } from "@vueuse/core";

type AppEvents = { type: "save" } | { type: "saveAlternate" }  | { type: "cancel" };

export const appBus = useEventBus<AppEvents>("global-app-events");
