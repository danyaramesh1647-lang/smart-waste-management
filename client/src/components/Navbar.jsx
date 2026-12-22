import { NavLink, useNavigate } from "react-router-dom";
import { Leaf, LayoutDashboard, FilePlus2, ClipboardList, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const styles = `
.nv { position: sticky; top: 0; z-index: 100; background: #263e30; color: #f7f6ef; }
.nv-inner { width: min(1180px, 92%); margin: auto; min-height: 76px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
.nv-brand { display: flex; align-items: center; gap: 10px; }
.nv-logo, .nv-avatar { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: #d9e7b8; color: #263e30; font-weight: 800; }
.nv-brand strong { display: block; font: 800 20px 'Manrope', sans-serif; }
.nv-brand small, .nv-user small { display: block; font-size: 11px; color: #c5d1c3; }
.nv-links { display: flex; gap: 6px; }
.nv-link { display: flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 30px; font-size: 14px; font-weight: 600; }
.nv-link.active { background: #f7f6ef; color: #263e30; }
.nv-user { display: flex; align-items: center; gap: 10px; font-size: 13px; }
.nv button { border: none; background: none; color: #f7f6ef; padding: 8px; }
.nv .nv-menu { display: none; }
@media (max-width: 860px) {
    .nv-inner { padding: 12px 0; }
    .nv .nv-menu { display: block; }
    .nv-links, .nv-user { display: none; width: 100%; }
    .nv-links.open { display: flex; flex-direction: column; order: 3; }
    .nv-user.open { display: flex; flex-wrap: wrap; order: 4; }
}
`;

const Navbar = () => {
    const { user, isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const links = isAdmin
        ? [{ name: "Dashboard", path: "/admin", icon: LayoutDashboard }]
        : [
            { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
            { name: "Report Waste", path: "/report", icon: FilePlus2 },
            { name: "My Reports", path: "/my-reports", icon: ClipboardList }
        ];

    return (
        <header className="nv">
            <style>{styles}</style>
            <div className="nv-inner">
                <NavLink to={isAdmin ? "/admin" : "/dashboard"} className="nv-brand">
                    <span className="nv-logo"><Leaf size={22} /></span>
                    <span>
                        <strong>ReCircle</strong>
                        <small>Smart waste management</small>
                    </span>
                </NavLink>

                <button className="nv-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <nav className={`nv-links ${menuOpen ? "open" : ""}`}>
                    {links.map((link) => {
                        const Icon = link.icon;
                        return (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={({ isActive }) => `nv-link ${isActive ? "active" : ""}`}
                                onClick={() => setMenuOpen(false)}
                            >
                                <Icon size={17} />
                                {link.name}
                            </NavLink>
                        );
                    })}
                </nav>

                <div className={`nv-user ${menuOpen ? "open" : ""}`}>
                    <div className="nv-avatar">{user?.name?.charAt(0).toUpperCase() || "U"}</div>
                    <div>
                        <strong>{user?.name}</strong>
                        <small>{isAdmin ? "Administrator" : "User"}</small>
                    </div>
                    <button onClick={handleLogout} title="Logout" aria-label="Logout">
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;