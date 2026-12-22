import { Link } from "react-router-dom";
import { Leaf, Plus, ClipboardList, ArrowRight, Recycle, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { getReports } from "../services/api";

const styles = `
.dashboard-page .db-welcome { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px; padding: 36px; border-radius: 20px; background: #dce7d9; }
.db-welcome h1 { margin: 0 0 8px; font: 800 clamp(30px, 5vw, 44px) 'Manrope', sans-serif; color: #263e30; }
.db-welcome p { margin: 0 0 22px; max-width: 520px; line-height: 1.6; }
.dashboard-page .db-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin: 24px 0 36px; }
.db-stat { display: flex; align-items: center; gap: 16px; padding: 22px; border-radius: 16px; background: #fffefa; border: 1px solid #e5e8df; color: #263e30; }
.db-stat p { margin: 0; font-size: 13px; color: #6d7569; }
.db-stat h2 { margin: 4px 0 0; font: 800 30px 'Manrope', sans-serif; }
.dashboard-page .section-heading h2 { letter-spacing: normal; }
.db-link { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; color: #3e5b43; }
.db-list { display: grid; gap: 12px; }
.db-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; padding: 18px; border-radius: 14px; background: #fffefa; border: 1px solid #e5e8df; }
.db-row > div { flex: 1; min-width: 180px; }
.db-row h3 { margin: 0 0 4px; font-size: 16px; }
.db-row p { display: flex; align-items: center; gap: 6px; margin: 0; font-size: 13px; color: #6d7569; }
.db-row .status-badge.collected { background: #e6f4e8; color: #39714b; }
@media (max-width: 600px) {
    .dashboard-page .db-welcome { padding: 24px; }
    .dashboard-page .db-stats { grid-template-columns: 1fr; }
}
`;

const Dashboard = () => {
    const { user } = useAuth();
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const data = await getReports();
                setReports(data.reports || []);
            } catch (error) {
                console.error("Failed to fetch reports:", error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    const stats = [
        { label: "Total reports", value: reports.length, icon: ClipboardList },
        { label: "In progress", value: reports.filter(r => r.status === "In Progress").length, icon: Clock },
        { label: "Collected", value: reports.filter(r => r.status === "Collected").length, icon: CheckCircle2 }
    ];

    const recentReports = reports.slice(0, 4);

    return (
        <div className="dashboard-page">
            <style>{styles}</style>

            <section className="db-welcome">
                <div>
                    <h1>Hello, {user?.name?.split(" ")[0] || "there"}.</h1>
                    <p>Every waste report you submit helps create a cleaner, healthier neighbourhood.</p>
                    <Link to="/report" className="primary-button">
                        <Plus size={18} />
                        Report waste
                    </Link>
                </div>
            </section>

            <section className="db-stats">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <article className="db-stat" key={stat.label}>
                            <Icon size={26} />
                            <div>
                                <p>{stat.label}</p>
                                <h2>{loading ? "—" : stat.value}</h2>
                            </div>
                        </article>
                    );
                })}
            </section>

            <section>
                <div className="section-heading">
                    <h2>Your recent reports</h2>
                    <Link to="/my-reports" className="db-link">
                        View all <ArrowRight size={16} />
                    </Link>
                </div>

                {loading ? (
                    <div className="empty-state">Loading your reports...</div>
                ) : recentReports.length === 0 ? (
                    <div className="empty-state">
                        <Recycle size={30} />
                        <h3>No reports yet</h3>
                        <p>Your activity will appear here once you report a waste issue in your area.</p>
                        <Link to="/report" className="db-link">
                            Submit your first report <ArrowRight size={16} />
                        </Link>
                    </div>
                ) : (
                    <div className="db-list">
                        {recentReports.map((report) => (
                            <article className="db-row" key={report._id}>
                                <Leaf size={20} />
                                <div>
                                    <h3>{report.wasteType} waste</h3>
                                    <p>
                                        <MapPin size={14} />
                                        {report.area} · {report.landmark}
                                    </p>
                                </div>
                                <span className={`status-badge ${report.status.toLowerCase().replace(" ", "-")}`}>
                                    {report.status}
                                </span>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Dashboard;