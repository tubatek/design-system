export class QuantityError extends Error {
  constructor(code: string) {
    super(code);
    this.code = code;
  }
  readonly code: string;
}

function decimal(value: string) {
  if (typeof value !== "string" || value.length > 128 || !/^-?[0-9]+(?:\.[0-9]+)?$/.test(value))
    throw new QuantityError("INVALID_VALUE");
  const [whole, fraction = ""] = value.split(".");
  return { coefficient: BigInt(whole + fraction), scale: fraction.length };
}

const units = new Map<string, [string, number]>([
  ["g", ["mass", 0]], ["kg", ["mass", 3]],
  ["m", ["length", 0]], ["km", ["length", 3]],
  ["mL", ["volume", 0]], ["L", ["volume", 3]],
  ["case", ["sku", 0]], ["each", ["sku", 0]], ["pallet", ["sku", 0]],
]);

export function convertQuantity(input: { value: string; from: string; to: string }): string {
  const { coefficient, scale } = decimal(input?.value);
  const from = units.get(input.from);
  const to = units.get(input.to);
  if (!from || !to) throw new QuantityError("UNKNOWN_UNIT");
  if (from[0] === "sku" || to[0] === "sku") throw new QuantityError("CONTEXT_REQUIRED");
  if (from[0] !== to[0]) throw new QuantityError("DIMENSION_MISMATCH");
  const places = scale - from[1] + to[1];
  if (places <= 0) return String(coefficient * 10n ** BigInt(-places));
  const sign = coefficient < 0n ? "-" : "";
  const digits = String(coefficient).slice(sign.length).padStart(places + 1, "0");
  const tail = digits.slice(-places).replace(/0+$/, "");
  return sign + digits.slice(0, -places) + (tail ? "." + tail : "");
}

const minorDigits = new Map([["VND", 0], ["JPY", 0], ["USD", 2], ["KWD", 3]]);

export function parseMoney(input: {
  value: string; currency: string; rounding?: "reject" | "halfAwayFromZero";
}): string {
  const { coefficient, scale } = decimal(input?.value);
  const digits = minorDigits.get(input.currency);
  if (digits === undefined) throw new QuantityError("UNKNOWN_CURRENCY");
  const { rounding = "reject" } = input;
  if (rounding !== "reject" && rounding !== "halfAwayFromZero")
    throw new QuantityError("INVALID_ROUNDING");
  if (scale <= digits) return String(coefficient * 10n ** BigInt(digits - scale));
  const divisor = 10n ** BigInt(scale - digits);
  const remainder = coefficient % divisor;
  if (remainder && rounding === "reject") throw new QuantityError("PRECISION_LOSS");
  const magnitude = remainder < 0n ? -remainder : remainder;
  const step = coefficient < 0n ? -1n : 1n;
  return String(coefficient / divisor + (2n * magnitude >= divisor ? step : 0n));
}
