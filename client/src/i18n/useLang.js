import { useSyncExternalStore } from "react";
import translations from "./translations";

export const LANGUAGES = {
    en: { label: "English", locale: "en-IN", speech: "en-IN" },
    ta: { label: "தமிழ்", locale: "ta-IN", speech: "ta-IN" },
    hi: { label: "हिन्दी", locale: "hi-IN", speech: "hi-IN" }
};

const STORAGE_KEY = "lang";

const readSaved = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return LANGUAGES[saved] ? saved : "en";
    } catch {
        return "en";
    }
};

let current = readSaved();
const listeners = new Set();

const applyToPage = () => {
    document.documentElement.lang = current;
    document.documentElement.dataset.lang = current;
};

const addFonts = () => {
    if (document.getElementById("recircle-lang-fonts")) return;

    const link = document.createElement("link");
    link.id = "recircle-lang-fonts";
    link.rel = "stylesheet";
    link.href =
        "https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;600;800&family=Noto+Sans+Devanagari:wght@400;600;800&display=swap";

    document.head.appendChild(link);

    const style = document.createElement("style");
    style.id = "recircle-lang-style";

    style.textContent = `

/* TAMIL FONT */

html[data-lang="ta"] :is(
    body, h1, h2, h3, p, span, small, strong,
    a, li, label, button, input, textarea, select
) {
    font-family: 'Noto Sans Tamil', sans-serif !important;
}

/* HINDI FONT */

html[data-lang="hi"] :is(
    body, h1, h2, h3, p, span, small, strong,
    a, li, label, button, input, textarea, select
) {
    font-family: 'Noto Sans Devanagari', sans-serif !important;
}

/* COMPACT BODY TEXT */

html[data-lang="ta"] body,
html[data-lang="hi"] body {
    font-size: 13px;
}

/* REDUCE LARGE HEADINGS */

html[data-lang="ta"] h1,
html[data-lang="hi"] h1 {
    zoom: 0.82;
    line-height: 1.3 !important;
    letter-spacing: normal !important;
}

html[data-lang="ta"] h2,
html[data-lang="hi"] h2 {
    zoom: 0.90;
    line-height: 1.4 !important;
    letter-spacing: normal !important;
}

html[data-lang="ta"] h3,
html[data-lang="hi"] h3 {
    zoom: 0.95;
    line-height: 1.5 !important;
    letter-spacing: normal !important;
}

/* BODY TEXT SPACING */

html[data-lang="ta"] :is(p, span, li, label, small, a, button),
html[data-lang="hi"] :is(p, span, li, label, small, a, button) {
    line-height: 1.6;
}

/* NAVIGATION AND BUTTONS */

html[data-lang="ta"] .navbar-links a,
html[data-lang="hi"] .navbar-links a {
    font-size: 11px;
}

html[data-lang="ta"] .primary-button,
html[data-lang="ta"] .secondary-button,
html[data-lang="hi"] .primary-button,
html[data-lang="hi"] .secondary-button {
    font-size: 11px;
}

`;

    document.head.appendChild(style);
};

applyToPage();
addFonts();

export const setLanguage = (lang) => {
    if (!LANGUAGES[lang] || lang === current) return;

    current = lang;

    try {
        localStorage.setItem(STORAGE_KEY, lang);
    } catch {
        /* storage unavailable */
    }

    applyToPage();
    listeners.forEach((listener) => listener());
};

const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

export const useLang = () => {
    const lang = useSyncExternalStore(subscribe, () => current);

    const t = (key, vars) => {
        let text = translations[lang][key] ?? translations.en[key] ?? key;

        if (vars) {
            Object.keys(vars).forEach((name) => {
                text = text.replaceAll(`{${name}}`, String(vars[name]));
            });
        }

        return text;
    };

    return {
        lang,
        setLang: setLanguage,
        t,
        locale: LANGUAGES[lang].locale,
        speechLang: LANGUAGES[lang].speech
    };
};