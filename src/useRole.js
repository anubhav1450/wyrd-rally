import { useState } from "react";
import { ROLE_PRESETS } from "./data/rallyData.js";

const KEY = "rally-role";

/** Which role preset the person is viewing as. Decides which tools appear in the sidebar. */
export default function useRole() {
  const [roleId, setRoleId] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (ROLE_PRESETS.some((r) => r.id === saved)) return saved;
    } catch {
      /* no storage: fall back to the default */
    }
    return ROLE_PRESETS[0].id;
  });

  function change(id) {
    setRoleId(id);
    try {
      localStorage.setItem(KEY, id);
    } catch {
      /* private mode: the choice just won't persist */
    }
  }

  return [ROLE_PRESETS.find((r) => r.id === roleId), change];
}
