import { Languages } from "lucide-react";
import { useLang, LANGUAGES } from "../i18n/useLang";

const styles = `
.lang-switch { display: inline-flex; align-items: center; gap: 6px; color: inherit; }
.lang-switch select { height: 34px; padding: 0 8px; border-radius: 8px; border: 1px solid rgba(127, 127, 127, 0.55); background: transparent; color: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
.lang-switch select option { color: #263e30; background: #fffefa; }
`;

const LanguageSwitcher = () => {
    const { lang, setLang, t } = useLang();

    return (
        <div className="lang-switch">
            <style>{styles}</style>
            <Languages size={17} aria-hidden="true" />
            <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                aria-label={t("lang.label")}
            >
                {Object.entries(LANGUAGES).map(([code, info]) => (
                    <option key={code} value={code}>{info.label}</option>
                ))}
            </select>
        </div>
    );
};

export default LanguageSwitcher;