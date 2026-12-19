import useHashRoute from "./useHashRoute.js";
import DesignSystem from "./pages/DesignSystem.jsx";

export default function App() {
  const route = useHashRoute();
  if (route === "/design-system") return <DesignSystem />;
  return (
    <main style={{ padding: "var(--space-8)" }}>
      <h1>Rally</h1>
      <p>Whose move is it?</p>
      <p><a href="#/design-system">Design system</a></p>
    </main>
  );
}
