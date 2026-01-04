import { skill, type SkillDefinition } from "@opencode-ai/plugin";

export const debugging: SkillDefinition = skill({
  name: "debugging",
  description:
    "Systematic debugging techniques and strategies. Use when hunting bugs or troubleshooting issues.",
  content: `# Debugging Strategies

## Systematic Approach

### 1. Reproduce the Bug
- Get exact steps to reproduce
- Identify minimal reproduction case
- Note environment details (OS, versions, etc.)

### 2. Gather Information
- Read error messages carefully
- Check logs (application, server, browser console)
- Review recent changes (\`git log\`, \`git diff\`)
- Search for similar issues

### 3. Form Hypotheses
- What could cause this behavior?
- What changed recently?
- What assumptions might be wrong?

### 4. Test Hypotheses
- Add logging/breakpoints
- Isolate components
- Test in different environments
- Binary search through commits (\`git bisect\`)

### 5. Fix and Verify
- Make targeted fix
- Test the fix
- Check for regressions
- Add tests to prevent recurrence

## Debugging Techniques

### Print Debugging
\`\`\`javascript
console.log('=== DEBUG ===')
console.log('variable:', JSON.stringify(variable, null, 2))
console.log('type:', typeof variable)
console.log('stack:', new Error().stack)
\`\`\`

### Breakpoint Debugging
- Set breakpoints at suspicious locations
- Step through code execution
- Inspect variables and call stack
- Use conditional breakpoints

### Binary Search (git bisect)
\`\`\`bash
git bisect start
git bisect bad          # Current commit is bad
git bisect good v1.0    # Known good commit
# Test each commit, mark good/bad
git bisect reset        # When done
\`\`\`

### Rubber Duck Debugging
Explain the problem out loud, step by step:
1. What should happen?
2. What actually happens?
3. What have you tried?
4. What assumptions are you making?

## Common Bug Patterns

### Off-by-One Errors
- Array index bounds
- Loop conditions
- String slicing

### Null/Undefined
- Missing null checks
- Async timing issues
- Uninitialized variables

### Race Conditions
- Async operations completing out of order
- Shared state modifications
- Missing locks/synchronization

### State Management
- Stale state
- Unexpected mutations
- Missing state updates

## Tools

### JavaScript/TypeScript
- Browser DevTools
- \`debugger\` statement
- Source maps

### Node.js
- \`node --inspect\`
- \`console.trace()\`
- Debug module

### General
- Postman/curl for API testing
- Network tab for HTTP issues
- Memory profilers for leaks`,
});
