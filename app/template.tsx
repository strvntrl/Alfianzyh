import type { ReactNode } from "react";

/** Re-mounted by the App Router on navigation to give each route a short, quiet entrance. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="route-arrive">{children}</div>;
}
