import { Link, useRouterState } from "@tanstack/react-router";

export function PreviewSwitch() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const today = path === "/today" || path.startsWith("/today/");
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-[80] flex justify-center px-3">
      <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-black/10 bg-white p-1 text-sm shadow-[0_8px_30px_rgba(0,0,0,0.18)]">
        <span className="px-2 text-[11px] font-semibold uppercase tracking-wide text-neutral-500">Preview</span>
        <Link
          to="/"
          className={
            "inline-flex min-h-11 items-center rounded-full px-3 font-semibold " +
            (!today ? "bg-neutral-950 text-white" : "text-neutral-800")
          }
        >
          Ledger
        </Link>
        <Link
          to="/today"
          className={
            "inline-flex min-h-11 items-center rounded-full px-3 font-semibold " +
            (today ? "bg-[#1665d8] text-white" : "text-neutral-800")
          }
        >
          Williams Today
        </Link>
      </div>
    </div>
  );
}
