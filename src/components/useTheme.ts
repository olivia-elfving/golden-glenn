import { useState, useEffect } from "react";
import { themes } from "./themes";

// Later themes win over earlier ones. Months start at 0, so 11 is december.
export function themeFor(now: Date): string {
    const hour = now.getHours();
    const date = now.getDate();
    const month = now.getMonth();
    let theme = themes.Cars;

    // 5 is friday
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getDay
    if (now.getDay() === 5 && hour >= 15) {
        theme = themes.Bouncing;
    }
    /*
        15 februari: internationella barncancerdagen.
        28 december: menlösa barns dag
        20 november: barnkonventionens dag
        13 november: hint till barncancerfonden
    */

    const isNight = hour <= 4 || hour >= 23;
    const isHalloween = (month === 9 && date >= 30) || (month === 10 && date <= 6);
    if (isNight || isHalloween) {
        theme = themes.Ghosts;
    }

    // 13 && 20-27 december
    if (month === 11 && (date === 13 || (date >= 20 && date <= 27))) {
        theme = themes.Gingerbread;
    }

    // 28 december - 3 january, right after the gingerbreads
    if ((month === 11 && date >= 28) || (month === 0 && date <= 3)) {
        theme = themes.Fireworks;
    }

    return theme;
}

function currentTheme(): string {
    // Try a theme while developing: http://localhost:3000/?theme=fireworks
    if (process.env.NODE_ENV === "development") {
        const preview = new URLSearchParams(window.location.search).get("theme");
        if (preview && Object.values(themes).includes(preview)) {
            return preview;
        }
    }
    return themeFor(new Date());
}

function useTheme() {
    const [theme, setTheme] = useState<string>(currentTheme);

    useEffect(() => {
        const interval = setInterval(() => setTheme(currentTheme()), 60000);
        return () => clearInterval(interval);
    }, []);

    return theme;
}

export default useTheme;
