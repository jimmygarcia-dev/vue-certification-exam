import { ref, onMounted } from "vue";

const theme = ref("light");

export function useTheme() {
  const setTheme = (newTheme) => {
    theme.value = newTheme;

    document.documentElement.setAttribute("data-theme", newTheme);

    localStorage.setItem("theme", newTheme);
  };

  const toggleTheme = () => {
    setTheme(theme.value === "dark" ? "light" : "dark");
  };

  onMounted(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;

      setTheme(prefersDark ? "dark" : "light");
    }
  });

  return {
    theme,
    toggleTheme,
  };
}
