import useHashRoute from "./useHashRoute.js";
import useTheme from "./useTheme.js";
import { DesignSystemPage } from "./pages/DesignSystemPage.jsx";

export default function App() {
  const route = useHashRoute();
  const [theme, toggleTheme] = useTheme();

  return (
    <main className="r-main">
      {route === "/design-system" ? (
        <DesignSystemPage theme={theme} onToggleTheme={toggleTheme} />
      ) : (
        <>
          <h1 className="r-h1">Rally</h1>
          <p className="r-lead">Whose move is it?</p>
          <p><a href="#/design-system">Design system</a></p>
        </>
      )}
    </main>
  );
}
