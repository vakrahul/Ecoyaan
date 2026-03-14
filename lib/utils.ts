export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function generateOrderId(): string {
  return "ECO" + Date.now().toString(36).toUpperCase();
}
