// MCP server configurations
// These are registered via the config hook (existing pattern that works well)

// Fetch - simple HTTP fetching (no auth required)
export const fetch_mcp = {
  type: "remote" as const,
  url: "https://remote.mcpservers.org/fetch/mcp",
  enabled: true,
};

export const builtinMcps = {
  fetch_mcp,
};
