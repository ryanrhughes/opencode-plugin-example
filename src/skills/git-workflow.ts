import { skill, type SkillDefinition } from "@opencode-ai/plugin";

export const gitWorkflow: SkillDefinition = skill({
  name: "git-workflow",
  description:
    "Git workflow best practices including branching, commits, PRs, and conflict resolution. Use when working with git.",
  content: `# Git Workflow Best Practices

## Branching Strategy

### Branch Naming
- \`feature/<ticket>-<description>\` - New features
- \`fix/<ticket>-<description>\` - Bug fixes  
- \`hotfix/<description>\` - Urgent production fixes
- \`chore/<description>\` - Maintenance tasks

### Branch Lifecycle
1. Create branch from \`main\` or \`dev\`
2. Make focused commits
3. Open PR when ready for review
4. Squash and merge after approval
5. Delete branch after merge

## Commit Messages

### Format
\`\`\`
<type>(<scope>): <subject>

<body>

<footer>
\`\`\`

### Types
- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation only
- **style**: Formatting, missing semicolons
- **refactor**: Code change that neither fixes nor adds
- **test**: Adding tests
- **chore**: Maintenance

### Examples
\`\`\`
feat(auth): add OAuth2 login support

Implements Google and GitHub OAuth providers.
Includes token refresh handling.

Closes #123
\`\`\`

## Pull Requests

### PR Checklist
- [ ] Tests pass locally
- [ ] Code follows style guide
- [ ] Documentation updated
- [ ] No secrets or sensitive data
- [ ] Reasonable PR size (<500 lines)

### PR Description Template
\`\`\`markdown
## Summary
Brief description of changes

## Changes
- Bullet points of what changed

## Testing
How to test these changes

## Screenshots (if UI)
Before/after images
\`\`\`

## Conflict Resolution

### Steps
1. \`git fetch origin\`
2. \`git rebase origin/main\`
3. Resolve conflicts in each file
4. \`git add <resolved-files>\`
5. \`git rebase --continue\`
6. Force push: \`git push --force-with-lease\`

### Tips
- Communicate with teammates
- Keep branches short-lived
- Rebase frequently
- Use \`git rerere\` for recurring conflicts`,
});
