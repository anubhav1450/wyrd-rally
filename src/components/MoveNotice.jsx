import { useEffect } from "react";
import { Button } from "./ui";
import { dismissNotice, undoLast, useRally } from "../store.js";

/** Announces a move to screen readers, and offers undo for a few seconds. */
export default function MoveNotice() {
  const { notice } = useRally();
  const key = notice ? notice.count : 0;
  useEffect(() => {
    if (!key) return undefined;
    const t = setTimeout(dismissNotice, 8000);
    return () => clearTimeout(t);
  }, [key]);

  return (
    <div className="r-toast-region" role="status" aria-live="polite">
      {notice && (
        <div className="r-toast">
          <span>
            {notice.id} is now {notice.to === "them" ? "waiting on them" : "our move"}.
          </span>
          <Button size="sm" variant="ghost" onClick={undoLast}>
            Undo
          </Button>
        </div>
      )}
    </div>
  );
}
