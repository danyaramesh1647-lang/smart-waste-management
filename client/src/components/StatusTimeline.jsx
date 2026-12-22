import { useLang } from "../i18n/useLang";

const STEPS = ["Reported", "In Progress", "Collected"];

const styles = `
.st { display: flex; margin: 16px 0 6px; padding: 0; list-style: none; }
.st li { position: relative; flex: 1; text-align: center; font-size: 12px; opacity: 0.5; }
.st li.done { opacity: 1; }
.st li::before { content: ""; position: absolute; top: 7px; right: 50%; width: 100%; height: 2px; background: rgba(127, 127, 127, 0.4); }
.st li:first-child::before { display: none; }
.st li.done::before { background: #5f8a66; }
.st-dot { position: relative; z-index: 1; display: block; width: 16px; height: 16px; margin: 0 auto 6px; border-radius: 50%; border: 2px solid #5f8a66; background: transparent; }
.st li.done .st-dot { background: #5f8a66; }
.st strong { display: block; font-size: 12px; }
.st small { display: block; margin-top: 2px; font-size: 11px; opacity: 0.8; }
.st-proof { margin-top: 12px; }
.st-proof p { margin: 0 0 8px; font-size: 13px; font-weight: 700; }
.st-proof div { display: flex; flex-wrap: wrap; gap: 8px; }
.st-proof a { display: block; width: 84px; height: 84px; overflow: hidden; border-radius: 10px; border: 1px solid rgba(127, 127, 127, 0.35); }
.st-proof img { width: 100%; height: 100%; object-fit: cover; display: block; }
`;

const StatusTimeline = ({ report }) => {
    const { t, locale } = useLang();
    const currentIndex = STEPS.indexOf(report.status);

    const formatStamp = (date) =>
        new Date(date).toLocaleString(locale, {
            day: "numeric",
            month: "short",
            hour: "numeric",
            minute: "2-digit"
        });

    const stepTime = (step) => {
        const entry = (report.statusHistory || []).find((item) => item.status === step);
        if (entry) return entry.changedAt;
        // Older reports have no history, but we still know when they were reported
        if (step === "Reported") return report.createdAt || report.date;
        return null;
    };

    const proof = report.collectionProof || [];

    return (
        <>
            <style>{styles}</style>

            <ol className="st" aria-label={t("tl.progress")}>
                {STEPS.map((step, index) => {
                    const time = stepTime(step);
                    return (
                        <li key={step} className={index <= currentIndex ? "done" : ""}>
                            <span className="st-dot" />
                            <strong>{t(`status.${step}`)}</strong>
                            {index <= currentIndex && time && <small>{formatStamp(time)}</small>}
                        </li>
                    );
                })}
            </ol>

            {proof.length > 0 && (
                <div className="st-proof">
                    <p>{t("tl.proof")}</p>
                    <div>
                        {proof.map((image) => (
                            <a key={image.publicId} href={image.url} target="_blank" rel="noreferrer">
                                <img src={image.url} alt={t("tl.proofAlt")} />
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
};

export default StatusTimeline;