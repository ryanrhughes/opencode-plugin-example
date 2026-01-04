import type { Plugin } from "@opencode-ai/plugin";
import { reviewer, documenter } from "./agents";
import { analyze, explain, testGen } from "./commands";
import { gitWorkflow, debugging } from "./skills";
import { builtinMcps } from "./mcp";

export const TestPlugin: Plugin = async (ctx) => {
  console.log("[test-plugin] Loading test plugin...");

  return {
    // Native agent registration - no config mutation needed
    agent: {
      reviewer,
      documenter,
    },

    // Native command registration - appears as /analyze, /explain, /test-gen
    command: {
      analyze,
      explain,
      "test-gen": testGen,
    },

    // Native skill registration - available via skill tool
    skill: {
      "git-workflow": gitWorkflow,
      debugging,
    },

    // MCP servers still use config hook (works well, no change needed)
    config: async (config) => {
      config.mcp = config.mcp || {};
      for (const [name, mcp] of Object.entries(builtinMcps)) {
        if (!config.mcp[name]) {
          config.mcp[name] = mcp;
        }
      }
    },
  };
};
