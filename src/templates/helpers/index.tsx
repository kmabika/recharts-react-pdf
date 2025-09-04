export function formatUnderScoreStrings(input: string | undefined) {
  if (typeof input !== "string" || input.length === 0) {
    return "";
  }
  return input
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/^[a-z]/, (letter) => letter.toUpperCase());
}

export const getFillColor = (key: string) => {
  switch (key) {
    case "FAILED":
    case "High":
      return "#E34F6D";
    case "MAINTANANCE_REQUIRED":
      return "#339ECC";
    case "OUT_OF_SPECIFICATION":
    case "Medium":
      return "#F7C631";
    case "ACTIVE":
      return "#32B758";
    case "Low":
      return "#1F607C";
    case "CHECK_FUNCTION":
      return "#FBC197";
    default:
      return "#101828";
  }
};

export function formatListWithAnd(items: string[]) {
  if (!items) {
    return "-";
  }
  if (items.length === 0) return "-"; // Handle empty array.
  if (items.length === 1) return items[0]; // Return the single item with no punctuation.

  // Join all but the last one with commas, then add `&` between the last two items.
  return `${items.slice(0, -1).join(", ")} & ${items[items.length - 1]}`;
}

export function getAssignmentLabel(type: string | undefined | null) {
  switch (type) {
    case "AREAS":
      return "Assigned to area";

    case "AREAS_SUB_AREAS":
      return "Assigned to both";

    case "BOILERS":
      return "Assigned to boiler";

    case "ASSETS":
      return "Assigned to both";

    default:
      return "";
  }
}
