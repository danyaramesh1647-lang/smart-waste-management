import { useLang } from "../i18n/useLang";

const styles = `
.rph { margin: 12px 0; }
.rph p { margin: 0 0 8px; font-size: 13px; font-weight: 700; }
.rph div { display: flex; flex-wrap: wrap; gap: 8px; }
.rph a { display: block; width: 96px; height: 96px; overflow: hidden; border-radius: 10px; border: 1px solid rgba(127, 127, 127, 0.35); }
.rph img { width: 100%; height: 100%; object-fit: cover; display: block; }
`;

// Shows the photos a citizen attached to a report. Tap a photo to open it full size.
const ReportPhotos = ({ images = [] }) => {
    const { t } = useLang();

    if (!images || images.length === 0) return null;

    return (
        <div className="rph">
            <style>{styles}</style>
            <p>{t("rph.title")}</p>
            <div>
                {images.map((image) => (
                    <a key={image.publicId || image.url} href={image.url} target="_blank" rel="noreferrer">
                        <img src={image.url} alt={t("rph.alt")} loading="lazy" />
                    </a>
                ))}
            </div>
        </div>
    );
};

export default ReportPhotos;