type ClassDictionary = Record<string, boolean | null | undefined>;
type ClassInput =
  | string
  | number
  | null
  | undefined
  | boolean
  | ClassDictionary
  | ClassInput[];

export const SITE_URL = "https://vektor.ai";

export function cn(...inputs: ClassInput[]): string {
  const classes: string[] = [];

  const push = (value: ClassInput): void => {
    if (!value) {
      return;
    }

    if (typeof value === "string" || typeof value === "number") {
      classes.push(String(value));
      return;
    }

    if (Array.isArray(value)) {
      value.forEach(push);
      return;
    }

    Object.entries(value).forEach(([key, enabled]) => {
      if (enabled) {
        classes.push(key);
      }
    });
  };

  inputs.forEach(push);

  return classes.join(" ");
}

export function formatPrice(amount: number | null): string {
  if (amount === null) {
    return "Custom";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
