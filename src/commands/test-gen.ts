import { command, type CommandDefinition } from "@opencode-ai/plugin";

export const testGen: CommandDefinition = command({
  template: `Generate comprehensive tests for the following code or functionality:

$ARGUMENTS

Create tests that cover:
1. Happy path scenarios
2. Edge cases and boundary conditions
3. Error handling
4. Input validation
5. Integration points (if applicable)

Use the testing framework already in use in this project. Include clear test descriptions.`,
  description: "Generate tests for code or functionality",
  subtask: true,
});
