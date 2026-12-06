import { HookGrid } from "@/components/hook-grid/hook-grid";
import { hooks } from "@/data/hooks";

// The hook list is bundled at build time, so the whole route must stay static.
export const ensureStatic = "navigation";

export default function Home() {
  const hookCount = `${hooks.length} ${hooks.length === 1 ? "hook" : "hooks"}`;

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-base-300">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight">
            <span aria-hidden="true">🪝</span> HookHub
          </h1>
          <p className="mt-2 text-base-content/70">
            Discover open-source hooks for Claude Code
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {hooks.length > 0 && (
          <p className="mb-6 text-sm text-base-content/70">{hookCount}</p>
        )}
        <HookGrid hooks={hooks} />
      </main>

      <footer className="border-t border-base-300">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 text-sm text-base-content/70 sm:px-6 lg:px-8">
          New to hooks?{" "}
          <a
            href="https://code.claude.com/docs/en/hooks"
            target="_blank"
            rel="noopener noreferrer"
            className="link rounded-sm focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-base-content"
          >
            Read what Claude Code hooks are
          </a>
        </div>
      </footer>
    </div>
  );
}
