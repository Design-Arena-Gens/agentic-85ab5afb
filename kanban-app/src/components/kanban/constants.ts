export const priorityCopy = {
  low: {
    label: "Low",
    badge: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  },
  medium: {
    label: "Medium",
    badge: "bg-amber-50 text-amber-700 border border-amber-200",
  },
  high: {
    label: "High",
    badge: "bg-rose-50 text-rose-700 border border-rose-200",
  },
} as const;

export const priorityOptions = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
] as const;
