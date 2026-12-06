import type { HookCategory } from "@/types/hook";

interface CategoryBadgeProps {
  category: HookCategory;
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <span className={`badge badge-sm h-auto py-0.5 ${categoryColors[category]}`}>
      {category}
    </span>
  );
}

/**
 * One badge color per category. Full class names so Tailwind can detect them.
 * daisyUI's `badge-secondary` (both themes) and `badge-primary` (dark theme) fall below
 * WCAG AA contrast, so Workflow Automation uses a fixed violet that passes in both themes.
 */
const categoryColors: Record<HookCategory, string> = {
  "Safety & Security": "badge-error",
  "Code Quality & Formatting": "badge-success",
  "Git & Version Control": "badge-warning",
  Notifications: "badge-info",
  "Logging & Observability": "badge-neutral",
  "Context & Prompting": "badge-accent",
  "Workflow Automation": "border-transparent bg-violet-700 text-white",
};
