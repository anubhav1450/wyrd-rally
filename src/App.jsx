import useHashRoute from "./useHashRoute.js";
import useTheme from "./useTheme.js";
import useRole from "./useRole.js";
import Shell from "./components/Shell.jsx";
import MoveNotice from "./components/MoveNotice.jsx";
import ToolPage from "./pages/ToolPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import CallPage from "./pages/CallPage.jsx";
import { DesignSystemPage } from "./pages/DesignSystemPage.jsx";
import { EmptyState } from "./components/ui";
import { ROLE_PRESETS } from "./data/rallyData.js";

export default function App() {
  const route = useHashRoute();
  const [theme, toggleTheme] = useTheme();
  const [role, setRole] = useRole();

  let page;
  if (route === "/design-system") {
    page = <DesignSystemPage theme={theme} onToggleTheme={toggleTheme} />;
  } else if (route.startsWith("/tools/")) {
    page = <ToolPage toolId={route.split("/")[2]} role={role} onShowAll={() => setRole(ROLE_PRESETS[0].id)} />;
  } else if (/^\/clients\/[^/]+\/call$/.test(route)) {
    page = <CallPage clientId={route.split("/")[2]} />;
  } else if (route === "/") {
    page = <HomePage role={role} />;
  } else {
    page = <EmptyState title="Page not found" description="That address does not match anything in Rally. Use the sidebar." />;
  }

  return (
    <Shell route={route} role={role} onRoleChange={setRole} theme={theme} onToggleTheme={toggleTheme}>
      <main className="r-main" id="main">{page}</main>
      <MoveNotice />
    </Shell>
  );
}
