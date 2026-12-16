import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { categoryService } from "../services/financeService";

export default function Categories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ name: "", type: "EXPENSE" });

    const load = async () => {
        setLoading(true); setError("");
        try { setCategories((await categoryService.getAll()).data); }
        catch (err) { setError(err.response?.data?.message || "Unable to load categories."); }
        finally { setLoading(false); }
    };
    useEffect(() => { load(); }, []);

    const openCreate = () => { setEditing(null); setForm({ name: "", type: "EXPENSE" }); setShowModal(true); };
    const openEdit = (category) => { setEditing(category); setForm({ name: category.name, type: category.type }); setShowModal(true); };
    const submit = async (event) => {
        event.preventDefault(); setError("");
        try {
            if (editing) await categoryService.update(editing.id, form);
            else await categoryService.create(form);
            setShowModal(false); await load();
        } catch (err) { setError(err.response?.data?.message || "Unable to save category."); }
    };
    const remove = async (category) => {
        if (!window.confirm(`Delete ${category.name}?`)) return;
        try { await categoryService.delete(category.id); await load(); }
        catch (err) { setError(err.response?.data?.message || "Unable to delete category."); }
    };

    return (
        <div className="dashboard-layout"><Sidebar /><main className="dashboard-main">
            <header className="dashboard-header"><div><p className="header-date">ORGANIZE</p><h1>Categories</h1><p className="header-subtitle">Create categories for income and expenses.</p></div><button className="add-transaction-btn" onClick={openCreate}><Plus size={18} /> Add Category</button></header>
            {error && <div className="page-error">{error}</div>}
            {loading ? <div className="loading-state">Loading categories...</div> : <section className="category-grid">{categories.map((category) => <article className="category-card" key={category.id}><div><span className={`category-type ${category.type.toLowerCase()}`}>{category.type}</span><h3>{category.name}</h3></div><div className="category-actions"><button className="icon-button" onClick={() => openEdit(category)} aria-label={`Edit ${category.name}`}><Pencil size={16} /></button><button className="icon-button danger" onClick={() => remove(category)} aria-label={`Delete ${category.name}`}><Trash2 size={16} /></button></div></article>)}</section>}
            {!loading && !categories.length && <div className="dashboard-panel empty-state">No categories yet. Create one to organize your transactions.</div>}
        </main>{showModal && <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setShowModal(false)}><div className="modal-card"><div className="modal-heading"><h2>{editing ? "Edit Category" : "Add Category"}</h2><button className="icon-button" onClick={() => setShowModal(false)}><X size={20} /></button></div><form className="modal-form" onSubmit={submit}><label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label><label>Type<select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option value="EXPENSE">Expense</option><option value="INCOME">Income</option></select></label><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowModal(false)}>Cancel</button><button type="submit" className="primary-button">{editing ? "Save Changes" : "Add Category"}</button></div></form></div></div>}</div>
    );
}
