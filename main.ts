import { mkdirSync, writeFileSync } from "node:fs";

// The battery has watched the whole week; this is its closing statement.
const verdict =
  "3%: You have 4,000 unread emails, no charger, and a group chat still deciding brunch since Tuesday. I'm not the emergency.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", verdict + "\n", "utf8");
