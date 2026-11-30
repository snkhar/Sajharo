import { activeDesign } from "../design/active";

function nearestWeight(value: number): "400" | "500" | "600" | "700" {
  if (value >= 700) {
    return "700";
  }

  if (value >= 600) {
    return "600";
  }

  if (value >= 500) {
    return "500";
  }

  return "400";
}

export const typography = {
  fontSize: activeDesign.typography.size,
  lineHeight: activeDesign.typography.lineHeight,
  fontWeight: {
    regular: nearestWeight(activeDesign.typography.weight.regular),
    medium: nearestWeight(activeDesign.typography.weight.medium),
    semibold: nearestWeight(activeDesign.typography.weight.semibold),
    bold: nearestWeight(activeDesign.typography.weight.bold),
  },
} as const;
