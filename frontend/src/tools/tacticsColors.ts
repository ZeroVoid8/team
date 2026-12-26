import { Tactics } from "@/interfaces/Team";

export const tacticalColor = (tactic: Tactics): string => {
  const { [tactic]: color = "transparent" }: Record<Tactics, string> = {
    Attack: "red-13",
    Defense: "light-blue-6",
    Seal: "deep-purple-6",
    Auras: "amber-8",
  };
  return color;
};

export const tacticalShadow = (tactic: Tactics) => {
  const { [tactic]: shadow = "none" }: Record<Tactics, string> = {
    Attack: "shadow-xl shadow-red-500/50",
    Defense: "shadow-xl shadow-blue-500/50",
    Seal: "shadow-xl shadow-indigo-500/50",
    Auras: "shadow-xl shadow-amber-500/50",
  };
  return shadow;
};
