import { CategoryBadge } from "@/components/category-badge/category-badge";
import type { Hook } from "@/types/hook";

interface HookCardProps {
  hook: Hook;
}

export function HookCard({ hook }: HookCardProps) {
  const { name, category, description, events, repoUrl } = hook;
  const hasEvents = events !== undefined && events.length > 0;

  return (
    <article className="card card-border h-full border-base-300 bg-base-100 transition hover:border-base-content/30 hover:shadow-md focus-within:border-base-content/30 focus-within:shadow-md">
      <div className="card-body gap-3">
        <h2 className="card-title text-lg font-semibold">{name}</h2>
        <div>
          <CategoryBadge category={category} />
        </div>
        <p className="line-clamp-3 text-sm text-base-content/80">
          {description}
        </p>
        {hasEvents && (
          <ul className="flex flex-wrap gap-1.5" aria-label="Events">
            {events.map((event) => (
              <li
                key={event}
                className="rounded bg-base-200 px-1.5 py-0.5 font-mono text-xs text-base-content/80"
              >
                {event}
              </li>
            ))}
          </ul>
        )}
        <div className="card-actions mt-auto pt-2">
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link link-hover rounded-sm text-sm font-medium focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-base-content"
          >
            View on GitHub<span className="sr-only">: {name}</span>{" "}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </article>
  );
}
