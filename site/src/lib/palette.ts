/**
 * Fixed categorical colours, used on every chart so that a species, owner or
 * management category always has the same colour. Based on the Okabe–Ito palette,
 * which stays distinguishable for the common forms of colour-vision deficiency.
 */
export const SPECIES_ORDER = [
  "pine",
  "spruce",
  "birch",
  "aspen",
  "black_alder",
  "grey_alder",
  "other",
] as const;

export const SPECIES_COLORS: Record<string, string> = {
  pine: "#009E73",
  spruce: "#0072B2",
  birch: "#E69F00",
  aspen: "#CC79A7",
  black_alder: "#D55E00",
  grey_alder: "#56B4E9",
  other: "#8C8C8C",
};

export const MGMT_COLORS: Record<string, string> = {
  commercial: "#4E8F6A",
  restricted: "#E69F00",
  non_managed: "#0072B2",
  managed: "#4E8F6A",
};

export const HARVEST_GROUP_COLORS: Record<string, string> = {
  regeneration: "#0072B2",
  tending: "#56B4E9",
  other: "#8C8C8C",
};

export const ACCENT = "#0B6E4F";
