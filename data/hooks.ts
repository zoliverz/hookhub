import type { Hook } from "@/types/hook";

/**
 * Hand-curated list of Claude Code hooks, shown on the main page in this order.
 * To add a hook, append an entry and open a pull request. See docs/spec.md §3–§5.
 */
export const hooks: Hook[] = [
  {
    id: "block-dangerous-commands",
    name: "Block Dangerous Commands",
    category: "Safety & Security",
    description:
      "Blocks destructive shell commands like rm -rf ~, fork bombs, curl | sh and force-push to main.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    events: ["PreToolUse"],
  },
  {
    id: "protect-secrets",
    name: "Protect Secrets",
    category: "Safety & Security",
    description:
      "Prevents Claude from reading, modifying or exfiltrating sensitive files such as .env and keys.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    events: ["PreToolUse"],
  },
  {
    id: "claude-code-safety-net",
    name: "Claude Code Safety Net",
    category: "Safety & Security",
    description:
      "CLI hook that catches destructive git and filesystem commands before they run.",
    repoUrl: "https://github.com/kenryu42/claude-code-safety-net",
    events: ["PreToolUse"],
  },
  {
    id: "gryph",
    name: "Gryph",
    category: "Safety & Security",
    description:
      "Enforces YAML-defined policy rules on agent actions and logs events for auditing.",
    repoUrl: "https://github.com/safedep/gryph",
    events: ["PreToolUse"],
  },
  {
    id: "git-safety",
    name: "Git Safety",
    category: "Git & Version Control",
    description:
      "Branch-aware git guardrails with protection against destructive gh operations.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    events: ["PreToolUse"],
  },
  {
    id: "auto-stage",
    name: "Auto Stage",
    category: "Git & Version Control",
    description:
      "Automatically stages (git add) files that Claude edits or creates.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    events: ["PostToolUse"],
  },
  {
    id: "protect-tests",
    name: "Protect Tests",
    category: "Code Quality & Formatting",
    description:
      "Blocks Claude from deleting or skipping tests to make a build pass.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    events: ["PreToolUse"],
  },
  {
    id: "format-code",
    name: "Format Code",
    category: "Code Quality & Formatting",
    description: "Runs ruff or prettier automatically after every file edit.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    events: ["PostToolUse"],
  },
  {
    id: "notify-permission",
    name: "Notify on Permission",
    category: "Notifications",
    description:
      "Sends a Slack alert when Claude is waiting for your input or approval.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    events: ["Notification"],
  },
  {
    id: "session-logger",
    name: "Session Logger",
    category: "Logging & Observability",
    description:
      "Writes a Markdown log of each session: prompts, tool calls and outcomes.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    events: ["SessionStart", "PostToolUse", "SessionEnd"],
  },
  {
    id: "config-watch",
    name: "Config Watch",
    category: "Workflow Automation",
    description: "Surfaces or blocks configuration changes made mid-session.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    events: ["ConfigChange"],
  },
  {
    id: "subagent-spawn-cap",
    name: "Subagent Spawn Cap",
    category: "Workflow Automation",
    description:
      "Enforces a per-session budget on how many subagents Claude can spawn.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    events: ["PreToolUse"],
  },
];
