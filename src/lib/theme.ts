import { setDefaultThemeBySystem } from "@/hooks/useTheme";

setDefaultThemeBySystem
export  function getCurrentTheme() {
    const theme =
        typeof window !== "undefined"
            ? localStorage.getItem("theme")
            : null;
    if (theme) {
        return theme =="dark"? "dark" : "light";
    } else {
        const defaultTheme = setDefaultThemeBySystem();
        return defaultTheme;
    }
}