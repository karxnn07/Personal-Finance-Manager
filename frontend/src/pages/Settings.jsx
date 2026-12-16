import { useState } from "react";
import { User, Bell, Shield, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { logoutUser } from "../services/authService";

export default function Settings() {
    const navigate = useNavigate();
    const storedUser = (() => { try { return JSON.parse(localStorage.getItem("user")) || {}; } catch { return {}; } })();
    const [notifications, setNotifications] = useState(true);

    const logout = () => { logoutUser(); navigate("/login", { replace: true }); };

    return (
        <div className="dashboard-layout"><Sidebar /><main className="dashboard-main">
            <header className="dashboard-header"><div><p className="header-date">PREFERENCES</p><h1>Settings</h1><p className="header-subtitle">Manage your account and app preferences.</p></div></header>
            <section className="settings-grid">
                <article className="dashboard-panel settings-card"><div className="settings-card-heading"><div className="settings-icon"><User size={20} /></div><div><h3>Profile</h3><p>Account information</p></div></div><dl className="profile-details"><div><dt>Name</dt><dd>{storedUser.name || "FinTrack User"}</dd></div><div><dt>Email</dt><dd>{storedUser.email || "Not available"}</dd></div></dl></article>
                <article className="dashboard-panel settings-card"><div className="settings-card-heading"><div className="settings-icon"><Bell size={20} /></div><div><h3>Notifications</h3><p>App preferences</p></div></div><label className="toggle-row"><span>Transaction reminders</span><input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} /></label></article>
                <article className="dashboard-panel settings-card"><div className="settings-card-heading"><div className="settings-icon"><Shield size={20} /></div><div><h3>Security</h3><p>Session management</p></div></div><button className="logout-settings" onClick={logout}><LogOut size={18} /> Sign out</button></article>
            </section>
        </main></div>
    );
}
