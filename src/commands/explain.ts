import { command, type CommandDefinition } from "@opencode-ai/plugin";

export const explain: CommandDefinition = command({
  template: `Explain the following code, concept, or file in detail:

$ARGUMENTS

Provide a clear explanation that covers:
1. What it does (high-level overview)
2. How it works (step by step)
3. Key concepts and patterns used
4. Common use cases
5. Potential gotchas or edge cases`,
  description: "Explain code or concepts in detail",
});
