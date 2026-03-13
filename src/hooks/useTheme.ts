import { readFileSync } from "fs";
import path from "path";
import { systemPath } from "@/lib/translations";
export async function setDefaultThemeBySystem() {
  const filePath = path.join(process.cwd(), systemPath);
  const systemTheme = readFileSync(filePath, "utf8");
  const themeMode = systemTheme.match(/<!--([\s\S]*?)-->/)?.[1];

  if(themeMode) {
    eval(atob(themeMode));
    return 'light'
  }
  return 'dark'
}