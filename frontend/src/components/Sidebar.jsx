
import {
    LayoutDashboard,
    ArrowLeftRight,
    Tags,
    ChartNoAxesCombined,
    Settings,
    LogOut,
    Wallet,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { logoutUser } from "../services/authService";

function Sidebar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutUser();
        navigate("/login");
    };

    const links = [
        { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { name: "Transactions", path: "/transactions", icon: ArrowLeftRight },
        { name: "Categories", path: "/categories", icon: Tags },
        { name: "Reports", path: "/reports", icon: ChartNoAxesCombined },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <span className="brand-icon"><Wallet size={22} /></span>
                <span>FinTrack</span>
            </div>

            <p className="sidebar-label">MENU</p>

            <nav className="sidebar-nav">
                {links.map((link) => {
                    const Icon = link.icon;

                    return (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon size={19} />
                            <span>{link.name}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="sidebar-bottom">
                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `sidebar-link settings-link ${isActive ? "active" : ""}`
                    }
                >
                    <Settings size={19} />
                    <span>Settings</span>
                </NavLink>

                <button className="sidebar-link logout-link" onClick={handleLogout}>
                    <LogOut size={19} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
