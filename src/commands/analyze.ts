import { command, type CommandDefinition } from "@opencode-ai/plugin";

export const analyze: CommandDefinition = command({
  template: `Analyze the following code or file for potential issues, improvements, and best practices:

$ARGUMENTS

Provide a detailed analysis covering:
1. Code quality assessment
2. Potential bugs or edge cases
3. Performance considerations
4. Security concerns (if applicable)
5. Suggested improvements with examples`,
  description: "Analyze code for issues and improvements",
  agent: "reviewer",
});
