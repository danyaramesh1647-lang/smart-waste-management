import { useEffect, useState } from "react";
import { ClipboardList, MapPin, CalendarDays, Pencil, Trash2, X, Save, RefreshCw } from "lucide-react";
import { getReports, updateReport, deleteReport } from "../services/api";

const styles = `
.mr-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 24px; }
.mr-head h1 { margin: 0 0 6px; font: 800 clamp(30px, 5vw, 40px) 'Manrope', sans-serif; color: #263e30; }
.mr-head p { margin: 0; color: #6d7569; }
.mr-line { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 13px; }
.my-reports-page .report-card-actions button { display: inline-flex; align-items: center; gap: 6px; }
.mr-edit { border: 1px solid #cfd5c6; background: #fff; color: #263e30; }
.mr-modal { width: min(480px, 100%); max-height: 90vh; overflow-y: auto; padding: 24px; border-radius: 16px; background: #fffefa; }
.mr-modal-head { display: flex; justify-content: space-between; align-items: center; }
.mr-modal-head button { border: none; background: none; }
.my-reports-page .status-badge.collected { background: #e6f4e8; color: #39714b; }
`;

const MyReports = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingReport, setEditingReport] = useState(null);
    const [saving, setSaving] = useState(false);

    const fetchReports = async () => {
        try {
            setError("");
            const data = await getReports();
            setReports(data.reports || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReports();
    }, []);

    const handleEdit = ({ _id, area, landmark, description, wasteType }) => {
        setEditingReport({ _id, area, landmark, description, wasteType });
    };

    const handleEditChange = (e) => {
        setEditingReport({ ...editingReport, [e.target.name]: e.target.value });
    };

    const handleSave = async (e) => {
        e.preventDefault();

        if (editingReport.description.trim().length < 10) {
            setError("Description must contain at least 10 characters.");
            return;
        }

        setSaving(true);
        setError("");

        try {
            const { _id, ...updatedData } = editingReport;
            await updateReport(_id, updatedData);
            setEditingReport(null);
            await fetchReports();
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this report?")) return;

        try {
            setError("");
            await deleteReport(id);
            setReports((previous) => previous.filter((report) => report._id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });

    return (
        <div className="my-reports-page">
            <style>{styles}</style>

            <div className="mr-head">
                <div>
                    <h1>My reports</h1>
                    <p>Keep track of the waste issues you've reported.</p>
                </div>

                <button
                    className="secondary-button"
                    onClick={() => {
                        setLoading(true);
                        fetchReports();
                    }}
                >
                    <RefreshCw size={17} />
                    Refresh
                </button>
            </div>

            {error && <div className="form-error">{error}</div>}

            {loading ? (
                <div className="empty-state">Loading your reports...</div>
            ) : reports.length === 0 ? (
                <div className="empty-state">
                    <ClipboardList size={30} />
                    <h3>No reports found</h3>
                    <p>Your submitted reports will appear here.</p>
                </div>
            ) : (
                <div className="reports-list">
                    {reports.map((report) => (
                        <article className="report-card" key={report._id}>
                            <div className="report-card-top">
                                <div>
                                    <h3>{report.wasteType} waste</h3>
                                    <span className="mr-line report-date">
                                        <CalendarDays size={14} />
                                        {formatDate(report.date)}
                                    </span>
                                </div>

                                <span className={`status-badge ${report.status.toLowerCase().replace(" ", "-")}`}>
                                    {report.status}
                                </span>
                            </div>

                            <p className="mr-line">
                                <MapPin size={16} />
                                <strong>{report.area}</strong>
                                · {report.landmark}
                            </p>

                            <p>{report.description}</p>

                            {report.status === "Reported" ? (
                                <div className="report-card-actions">
                                    <button className="mr-edit" onClick={() => handleEdit(report)}>
                                        <Pencil size={15} />
                                        Edit
                                    </button>

                                    <button className="delete-button" onClick={() => handleDelete(report._id)}>
                                        <Trash2 size={15} />
                                        Delete
                                    </button>
                                </div>
                            ) : (
                                <p>This report can no longer be edited or deleted.</p>
                            )}
                        </article>
                    ))}
                </div>
            )}

            {editingReport && (
                <div className="modal-overlay">
                    <div className="mr-modal">
                        <div className="mr-modal-head">
                            <h2>Edit report</h2>
                            <button onClick={() => setEditingReport(null)} aria-label="Close">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSave} noValidate>
                            <div className="form-group">
                                <label>Area / Locality</label>
                                <input name="area" value={editingReport.area} onChange={handleEditChange} required />
                            </div>

                            <div className="form-group">
                                <label>Nearby landmark</label>
                                <input name="landmark" value={editingReport.landmark} onChange={handleEditChange} required />
                            </div>

                            <div className="form-group">
                                <label>Waste type</label>
                                <select name="wasteType" value={editingReport.wasteType} onChange={handleEditChange}>
                                    <option value="Household">Household</option>
                                    <option value="Plastic">Plastic</option>
                                    <option value="Construction">Construction</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Description</label>
                                <textarea name="description" rows="4" value={editingReport.description} onChange={handleEditChange} required />
                            </div>

                            <div className="modal-actions">
                                <button type="button" className="secondary-button" onClick={() => setEditingReport(null)}>
                                    Cancel
                                </button>

                                <button type="submit" className="primary-button" disabled={saving}>
                                    <Save size={17} />
                                    {saving ? "Saving..." : "Save changes"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyReports;