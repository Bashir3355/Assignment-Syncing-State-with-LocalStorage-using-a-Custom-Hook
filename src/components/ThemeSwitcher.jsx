import useLocalStorage from "../hooks/useLocalStorage";

/*
ThemeSwitcher Component

Purpose:
Demonstrates how the custom hook can be used.

This component allows users to switch between
Light Mode and Dark Mode.

The selected theme is automatically saved
inside localStorage and restored when the page
is refreshed.
*/

function ThemeSwitcher() {

  // Load theme from localStorage or use "light" by default
  const [theme, setTheme] = useLocalStorage("theme", "light");

  // Check whether dark mode is currently active
  const isDark = theme === "dark";

  /*
  Toggle between light and dark mode.

  When the state changes:
  1. React updates the UI.
  2. useEffect inside the hook saves the new value.
  */
  function toggleTheme() {
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <div className={isDark ? "page dark" : "page light"}>
      <div className="card">

        <h1>Theme Preference Demo</h1>

        <p>Current Theme: {theme}</p>

        <button onClick={toggleTheme}>
          Switch to {isDark ? "Light" : "Dark"} Mode
        </button>

        <p>
          Refresh the page and notice the theme stays saved.
        </p>

      </div>
    </div>
  );
}

export default ThemeSwitcher;