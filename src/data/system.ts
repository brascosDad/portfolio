import before from "../../docs/design-system/baseline.json";

export const baseline = {
  violations: before.violations.total,
  fontSizes: before.fontSizes,
  fontWeights: before.fontWeights,
};

// Zero is enforced: the build fails otherwise (scripts/check-design-system.mjs).
export const today = { violations: 0, fontSizes: 5, fontWeights: 2 };

export const typeStyles = [
  { name: "Heading 1", className: "text-h1", sample: "I’m a designer who builds with AI." },
  { name: "Heading 2", className: "text-h2", sample: "The Result" },
  { name: "Body", className: "text-body", sample: "My favorite part is discovery." },
  { name: "Small", className: "text-small", sample: "Atlanta-based" },
  { name: "Eyebrow", className: "text-eyebrow uppercase", sample: "Case studies" },
];

export const rules = [
  "Colors come from tokens. No one-off color codes.",
  "Text uses one of the five styles.",
  "Text is regular or bold. Nothing in between.",
  "Spacing and corners come from one short scale.",
  "There’s one button. Nobody writes another by hand.",
  "Every gray area is a cutout, and its shadow comes from the token.",
];

export const decisions = [
  {
    title: "Tests over documentation",
    why: "The old rules lived in a document, and the site drifted anyway. A rule that can fail a build doesn’t drift.",
  },
  {
    title: "Recreated products don’t follow the rules",
    why: "The product screens in the case studies recreate other companies’ software. Forcing my fonts and colors on them would make them wrong.",
  },
  {
    title: "No MCP server",
    why: "One site and one agent don’t need a live service to ask questions of. A file the agent can read does the same job. If a second product adopts this system, I’ll revisit it.",
  },
  {
    title: "Motion belongs to the reader",
    why: "The hero draws on its own, and the hood opens once to show what’s inside. If your device asks for less motion, the drawing holds still and the hood stays shut until you open it.",
  },
];
