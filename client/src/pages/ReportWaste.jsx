import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { createReport } from "../services/api";

const styles = `
.rp { width: min(720px, 92%); margin: auto; padding: 28px 0 60px; }
.rp-back { display: inline-flex; align-items: center; gap: 6px; border: none; background: none; padding: 0; color: #3e5b43; font-weight: 700; }
.rp h1 { margin: 18px 0 6px; font: 800 clamp(30px, 5vw, 40px) 'Manrope', sans-serif; color: #263e30; }
.rp > p { margin: 0 0 24px; color: #6d7569; line-height: 1.6; }
.rp .report-form-card h2 { margin: 6px 0 18px; }
.rp .primary-button { width: 100%; min-height: 52px; font-size: 15px; }
.rp-next { margin-top: 20px; padding: 24px 24px 24px 44px; border-radius: 14px; background: #dce7d9; color: #263e30; line-height: 1.9; }
@media (max-width: 500px) { .rp .report-form-card { padding: 18px; } }
`;

const ReportWaste = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ area: "", landmark: "", description: "", wasteType: "Household" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.area.trim() || !formData.landmark.trim()) {
            setError("Please fill in all required location details.");
            return;
        }

        if (formData.description.trim().length < 10) {
            setError("Description must contain at least 10 characters.");
            return;
        }

        setLoading(true);

        try {
            await createReport({
                area: formData.area.trim(),
                landmark: formData.landmark.trim(),
                description: formData.description.trim(),
                wasteType: formData.wasteType,
            });
            setSuccess(true);
            setTimeout(() => navigate("/my-reports"), 1500);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="success-screen">
                <div className="success-icon"><CheckCircle2 size={42} /></div>
                <h2>Report submitted successfully!</h2>
                <p>Thank you for helping make your community cleaner.</p>
                <span>Redirecting to your reports...</span>
            </div>
        );
    }

    return (
        <div className="rp">
            <style>{styles}</style>

            <button className="rp-back" onClick={() => navigate("/dashboard")}>
                <ArrowLeft size={17} />
                Back to dashboard
            </button>

            <h1>Report waste</h1>
            <p>Tell us where the waste is and what needs attention.</p>

            <form className="report-form-card" onSubmit={handleSubmit} noValidate>
                {error && <div className="form-error">{error}</div>}

                <h2>Location</h2>

                <div className="form-group">
                    <label htmlFor="area">Area / Locality *</label>
                    <input id="area" name="area" placeholder="e.g. Anna Nagar, Chennai" value={formData.area} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label htmlFor="landmark">Nearby landmark *</label>
                    <input id="landmark" name="landmark" placeholder="e.g. Near the public bus stop" value={formData.landmark} onChange={handleChange} />
                </div>

                <h2>Waste details</h2>

                <div className="form-group">
                    <label htmlFor="wasteType">Type of waste *</label>
                    <select id="wasteType" name="wasteType" value={formData.wasteType} onChange={handleChange}>
                        <option value="Household">Household</option>
                        <option value="Plastic">Plastic</option>
                        <option value="Construction">Construction</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description * (at least 10 characters)</label>
                    <textarea id="description" name="description" rows="5" placeholder="What is it, how big, and how long has it been there?" value={formData.description} onChange={handleChange} />
                </div>

                <button type="submit" className="primary-button" disabled={loading}>
                    {loading ? "Submitting report..." : "Submit report"}
                    {!loading && <ArrowRight size={18} />}
                </button>
            </form>

            <ol className="rp-next">
                <li>Your report is recorded.</li>
                <li>An administrator reviews and processes it.</li>
                <li>You track it until the waste is collected.</li>
            </ol>
        </div>
    );
};

export default ReportWaste;