import useHashRoute from "./useHashRoute.js";
import useTheme from "./useTheme.js";
import useRole from "./useRole.js";
import Shell from "./components/Shell.jsx";
import ToolPage from "./pages/ToolPage.jsx";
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
  } else if (route === "/") {
    page = (
      <div className="r-stack">
        <header className="r-page-head">
          <div>
            <p className="r-eyebrow">Home</p>
            <h1 className="r-h1">What needs your attention today</h1>
            <p className="r-lead">Coming next.</p>
          </div>
        </header>
      </div>
    );
  } else {
    page = <EmptyState title="Page not found" description="That address does not match anything in Rally. Use the sidebar." />;
  }

  return (
    <Shell route={route} role={role} onRoleChange={setRole} theme={theme} onToggleTheme={toggleTheme}>
      <main className="r-main" id="main">{page}</main>
    </Shell>
  );
}
