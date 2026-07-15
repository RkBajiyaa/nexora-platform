// Placeholder contact details — replace every field below with Nexora's real,
// verified contact information before launch.
export const contactChannels = [
  { icon: "Mail", label: "Email", value: "support@example.com", href: "mailto:support@example.com" },
  { icon: "Phone", label: "Phone", value: "+1 (000) 000-0000", href: "tel:+10000000000" },
  { icon: "Send", label: "Telegram", value: "@YourHandle", href: "#" },
  { icon: "MessageCircle", label: "WhatsApp", value: "Message Us", href: "#" },
] as const;

export const officeInfo = {
  hoursWeekday: "Mon – Fri, 09:00 – 18:00 UTC",
  hoursWeekend: "Reduced support",
  address: "Add your registered office address",
};

export const inquiryTypes = [
  "Technical Support",
  "Account Management",
  "Investment Products",
  "Security Concern",
  "General Inquiry",
] as const;
