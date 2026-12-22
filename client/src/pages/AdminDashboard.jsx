import { useEffect, useState } from "react";
import {
    ClipboardList,
    AlertCircle,
    Clock,
    CheckCircle2,
    MapPin,
    CalendarDays,
    Trash2,
    RefreshCw
} from "lucide-react";
import { getReports, updateReportStatus, deleteReport } from "../services/api";

const styles = `
.admin-page .admin-welcome { padding: 32px; border-radius: 20px; background: #dce7d9; }
.admin-page .admin-welcome h1 { margin-top: 0; }
.ad-stat { display: flex; align-items: center; gap: 14px; }
.ad-stat p { margin: 0; font-size: 13px; color: #6d7569; }
.ad-stat h2 { margin: 4px 0 0; }
.ad-line { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 13px; }
.admin-page .status-badge.collected { background: #e6f4e8; color: #39714b; }
.admin-report-actions button { display: inline-flex; align-items: center; gap: 6px; }
`;

const FILTERS = ["All", "Reported", "In Progress", "Collected"];

const AdminDashboard = () => {
    const [reports, setReports] = useState([]);
    const [filter, setFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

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

    const countOf = (status) =>
        reports.filter((report) => report.status === status).length;

    const filteredReports =
        filter === "All"
            ? reports
            : reports.filter((report) => report.status === filter);

    const handleStatusChange = async (report) => {
        const newStatus = report.status === "Reported" ? "In Progress" : "Collected";

        try {
            setUpdatingId(report._id);
            setError("");

            const data = await updateReportStatus(report._id, newStatus);

            setReports((previous) =>
                previous.map((item) =>
                    item._id === report._id
                        ? { ...item, ...data.report, reportedBy: item.reportedBy }
                        : item
                )
            );
        } catch (err) {
            setError(err.message);
        } finally {
            setUpdatingId(null);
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

    const stats = [
        { label: "Total reports", value: reports.length, icon: ClipboardList, className: "total" },
        { label: "Reported", value: countOf("Reported"), icon: AlertCircle, className: "pending" },
        { label: "In progress", value: countOf("In Progress"), icon: Clock, className: "progress" },
        { label: "Collected", value: countOf("Collected"), icon: CheckCircle2, className: "resolved" }
    ];

    return (
        <div className="admin-page">
            <style>{styles}</style>

            <section className="admin-welcome">
                <h1>Admin dashboard</h1>
                <p>Monitor community reports and manage waste collection from one place.</p>
            </section>

            <section className="admin-stats-grid">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <article className="admin-stat-card ad-stat" key={stat.className}>
                            <div className={`admin-stat-icon ${stat.className}`}>
                                <Icon size={21} />
                            </div>

                            <div>
                                <p>{stat.label}</p>
                                <h2>{loading ? "—" : stat.value}</h2>
                            </div>
                        </article>
                    );
                })}
            </section>

            <section className="admin-reports-section">
                <div className="section-heading">
                    <h2>Community reports</h2>

                    <button
                        className="secondary-button"
                        onClick={() => {
                            setLoading(true);
                            fetchReports();
                        }}
                    >
                        <RefreshCw size={16} />
                        Refresh
                    </button>
                </div>

                {error && <div className="form-error">{error}</div>}

                <div className="filter-tabs">
                    {FILTERS.map((status) => (
                        <button
                            key={status}
                            className={`filter-tab ${filter === status ? "active" : ""}`}
                            onClick={() => setFilter(status)}
                        >
                            {status}
                            <span>{status === "All" ? reports.length : countOf(status)}</span>
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="empty-state">Loading community reports...</div>
                ) : filteredReports.length === 0 ? (
                    <div className="empty-state">
                        <ClipboardList size={30} />
                        <h3>No reports found</h3>
                        <p>There are no reports in this category.</p>
                    </div>
                ) : (
                    <div className="admin-report-list">
                        {filteredReports.map((report) => (
                            <article className="admin-report-card" key={report._id}>
                                <div className="admin-report-top">
                                    <div className="admin-report-title">
                                        <div>
                                            <h3>{report.wasteType} waste</h3>

                                            <span className="ad-line">
                                                <CalendarDays size={14} />
                                                {formatDate(report.date)}
                                            </span>
                                        </div>
                                    </div>

                                    <span className={`status-badge ${report.status.toLowerCase().replace(" ", "-")}`}>
                                        {report.status}
                                    </span>
                                </div>

                                <p className="ad-line">
                                    <MapPin size={15} />
                                    {report.area} · {report.landmark}
                                </p>

                                <p className="admin-description">{report.description}</p>

                                <p className="reported-by">
                                    Reported by:{" "}
                                    <strong>{report.reportedBy?.name || "Unknown user"}</strong>
                                </p>

                                <div className="admin-report-actions">
                                    {report.status !== "Collected" && (
                                        <button
                                            className="status-action"
                                            onClick={() => handleStatusChange(report)}
                                            disabled={updatingId === report._id}
                                        >
                                            {updatingId === report._id
                                                ? "Updating..."
                                                : report.status === "Reported"
                                                    ? "Mark In Progress"
                                                    : "Mark Collected"}
                                        </button>
                                    )}

                                    <button className="delete-button" onClick={() => handleDelete(report._id)}>
                                        <Trash2 size={15} />
                                        Delete
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default AdminDashboard;