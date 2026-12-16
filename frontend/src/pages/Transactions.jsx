import { useEffect, useState } from "react";
import { Plus, Trash2, Search, X } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { transactionService, categoryService } from "../services/financeService";

const formatCurrency = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(value || 0));

export default function Transactions() {
    const [transactions, setTransactions] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState({ description: "", amount: "", transactionDate: new Date().toISOString().slice(0, 10), type: "EXPENSE", categoryId: "" });

    const load = async () => {
        setLoading(true); setError("");
        try {
            const [transactionRes, categoryRes] = await Promise.all([transactionService.getAll(), categoryService.getAll()]);
            setTransactions(transactionRes.data); setCategories(categoryRes.data);
        } catch (err) { setError(err.response?.data?.message || err.message || "Unable to load transactions."); }
        finally { setLoading(false); }
    };
    useEffect(() => { load(); }, []);

    const submit = async (event) => {
        event.preventDefault(); setSaving(true); setError("");
        try {
            await transactionService.create({ ...form, amount: Number(form.amount), categoryId: Number(form.categoryId) });
            setShowModal(false); setForm({ description: "", amount: "", transactionDate: new Date().toISOString().slice(0, 10), type: "EXPENSE", categoryId: "" });
            await load();
        } catch (err) { setError(err.response?.data?.message || err.message || "Unable to add transaction."); }
        finally { setSaving(false); }
    };

    const remove = async (id) => {
        if (!window.confirm("Delete this transaction?")) return;
        try { await transactionService.delete(id); await load(); }
        catch (err) { setError(err.response?.data?.message || "Unable to delete transaction."); }
    };

    const matchingCategories = categories.filter((category) => category.type === form.type);
    const filtered = transactions.filter((item) => `${item.description} ${item.categoryName}`.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="dashboard-layout"><Sidebar />
            <main className="dashboard-main">
                <header className="dashboard-header"><div><p className="header-date">FINANCE ACTIVITY</p><h1>Transactions</h1><p className="header-subtitle">Track and manage every income and expense.</p></div><button className="add-transaction-btn" onClick={() => setShowModal(true)}><Plus size={18} /> Add Transaction</button></header>
                {error && <div className="page-error">{error}</div>}
                <section className="dashboard-panel">
                    <div className="panel-toolbar"><div className="search-box"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search transactions" /></div><span className="muted-text">{filtered.length} transactions</span></div>
                    {loading ? <div className="loading-state">Loading transactions...</div> : <div className="table-wrapper"><table className="transactions-table"><thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>TYPE</th><th>DATE</th><th>AMOUNT</th><th></th></tr></thead><tbody>{filtered.map((item) => <tr key={item.id}><td>{item.description || "Untitled transaction"}</td><td><span className="category-badge">{item.categoryName}</span></td><td>{item.type}</td><td>{item.transactionDate}</td><td className={item.type === "INCOME" ? "amount-income" : "amount-expense"}>{item.type === "INCOME" ? "+" : "-"}{formatCurrency(item.amount)}</td><td><button className="icon-button danger" onClick={() => remove(item.id)} aria-label={`Delete ${item.description}`}><Trash2 size={16} /></button></td></tr>)}</tbody></table></div>}
                    {!loading && !filtered.length && <div className="empty-state">No transactions found.</div>}
                </section>
            </main>
            {showModal && <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setShowModal(false)}><div className="modal-card"><div className="modal-heading"><h2>Add Transaction</h2><button className="icon-button" onClick={() => setShowModal(false)} aria-label="Close"><X size={20} /></button></div><form className="modal-form" onSubmit={submit}><label>Description<input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></label><div className="form-row"><label>Amount<input type="number" min="0.01" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required /></label><label>Date<input type="date" value={form.transactionDate} onChange={(e) => setForm({ ...form, transactionDate: e.target.value })} required /></label></div><div className="form-row"><label>Type<select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value, categoryId: "" })}><option value="EXPENSE">Expense</option><option value="INCOME">Income</option></select></label><label>Category<select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} required><option value="">Select category</option>{matchingCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label></div><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowModal(false)}>Cancel</button><button type="submit" className="primary-button" disabled={saving}>{saving ? "Saving..." : "Add Transaction"}</button></div></form></div></div>}
        </div>
    );
}
