import { useId, useState } from "react";
import { Button, Input } from "./ui";
import { passBall } from "../store.js";
import { relativeTime } from "../clock.js";

const COURT = { us: "Us", them: "Them", done: "Done" };

/** Passes an item to the other side with an optional note, and shows the item's move history. */
export default function PassBall({ item }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const noteId = useId();
  if (item.move === "done") return null;

  const to = item.move === "us" ? "them" : "us";
  const label = to === "them" ? "Pass to them" : "They replied: take it back";

  function confirm(e) {
    e.preventDefault();
    passBall(item.id, to, note);
    setOpen(false);
    setNote("");
  }

  return (
    <div className="r-pass">
      {open ? (
        <form className="r-pass__form" onSubmit={confirm}>
          <Input
            id={noteId}
            label={to === "them" ? "What did you send them?" : "What did they say?"}
            hint="Optional. Saved in the history."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            autoFocus
          />
          <div className="r-pass__buttons">
            <Button type="submit" variant="primary" size="sm">
              {to === "them" ? "Pass the ball" : "Take the ball"}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      ) : (
        <Button size="sm" onClick={() => setOpen(true)}>
          {label}
        </Button>
      )}

      <details className="r-pass__history">
        <summary>
          History ({item.history.length}
          {item.bounces ? `, ball crossed ${item.bounces}×` : ""})
        </summary>
        <ol>
          {[...item.history].reverse().map((h, i) => (
            <li key={`${h.at}-${i}`}>
              <strong>{COURT[h.to]}</strong> · {h.note} <span>{h.by}, {relativeTime(h.at)}</span>
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
