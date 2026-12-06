import { HookCard } from "@/components/hook-card/hook-card";
import type { Hook } from "@/types/hook";

interface HookGridProps {
  hooks: Hook[];
}

export function HookGrid({ hooks }: HookGridProps) {
  if (hooks.length === 0)
    return (
      <p className="py-16 text-center text-base-content/70">
        No hooks yet. Check back soon.
      </p>
    );

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {hooks.map((hook) => (
        <li key={hook.id}>
          <HookCard hook={hook} />
        </li>
      ))}
    </ul>
  );
}
