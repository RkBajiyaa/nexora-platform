// NOTE: These are illustrative demo figures for the prototype/pitch (bento-grid
// stats section from the design spec). Swap for real, verifiable numbers sourced
// from your own dashboards before this ever becomes a live product.

export const homeStats = [
  { icon: "Users", value: "50k+", label: "Registered Users" },
  { icon: "TrendingUp", value: "12k+", label: "Active Investors" },
  { icon: "Wallet", value: "$100M+", label: "Total Investments" },
  { icon: "Banknote", value: "$45M+", label: "Total Withdrawals" },
  { icon: "Award", value: "$2M+", label: "Weekly Rewards" },
] as const;

export const aboutStats = [
  { value: "2024", label: "Platform Founded" },
  { value: "3", label: "Core Team Members" }, // TODO: update once bios/count are confirmed
  { value: "24/7", label: "Support Availability" },
  { value: "Multi-region", label: "Client Base" }, // TODO: replace with confirmed jurisdictions
] as const;

export const productsStats = [
  { value: "3", label: "Active Products" },
  { value: "Weekly", label: "Typical Payout Cadence" },
  { value: "0.5 ETH+", label: "Entry Point (lowest tier)" },
] as const;
