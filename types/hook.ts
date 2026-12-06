export type HookCategory =
  | "Safety & Security"
  | "Code Quality & Formatting"
  | "Git & Version Control"
  | "Notifications"
  | "Logging & Observability"
  | "Context & Prompting"
  | "Workflow Automation";

export type HookEvent =
  | "PreToolUse"
  | "PostToolUse"
  | "UserPromptSubmit"
  | "Notification"
  | "Stop"
  | "SubagentStop"
  | "SessionStart"
  | "SessionEnd"
  | "PreCompact"
  | "ConfigChange";

export interface Hook {
  /** Unique, URL-safe slug, e.g. "block-dangerous-commands" */
  id: string;
  /** Display name */
  name: string;
  /** One category from the fixed list */
  category: HookCategory;
  /** Short description, ideally ≤ 160 characters */
  description: string;
  /** Link to the GitHub repository (or folder inside it) hosting the hook */
  repoUrl: string;
  /** Claude Code event(s) the hook attaches to */
  events?: HookEvent[];
  /** GitHub owner / author handle */
  author?: string;
}
