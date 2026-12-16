import { useEffect, useState } from "react";
import {
    Wallet, TrendingUp, TrendingDown, PiggyBank,
    ArrowUpRight, ArrowDownRight, Plus, X,
} from "lucide-react";
import {
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
    CartesianGrid, Tooltip, PieChart, Pie, Cell,
} from "recharts";
import Sidebar from "../components/Sidebar";
import { dashboardService, transactionService, categoryService } from "../services/financeService";

const colors = ["#16a37b", "#3b82f6", "#a78bfa", "#f59e0b", "#ef6475"];
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency", currency: "INR", maximumFractionDigits: 0,
    }).format(Number(value || 0));
}

function Dashboard() {
    const [summary, setSummary] = useState({ totalIncome: 0, totalExpenses: 0, savings: 0 });
    const [monthlyData, setMonthlyData] = useState([]);
    const [categoryData, setCategoryData] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState({
        description: "", amount: "", transactionDate: new Date().toISOString().slice(0, 10),
        type: "EXPENSE", categoryId: "",
    });

    const load = async () => {
        setLoading(true);
        setError("");
        try {
            const [summaryRes, monthlyRes, categoryRes, transactionsRes, categoriesRes] =
                await Promise.all([
                    dashboardService.getSummary(), dashboardService.getMonthly(),
                    dashboardService.getCategoryExpenses(), transactionService.getAll(),
                    categoryService.getAll(),
                ]);
            setSummary(summaryRes.data);
            setMonthlyData(monthlyRes.data.map((item) => ({
                month: monthNames[item.month - 1] || item.month,
                income: Number(item.income || 0),
                expenses: Number(item.expenses || 0),
            })));
            setCategoryData(categoryRes.data.map((item) => ({
                name: item.categoryName, value: Number(item.totalAmount || 0),
            })));
            setTransactions(transactionsRes.data);
            setCategories(categoriesRes.data);
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Unable to load dashboard data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(); }, []);

    const matchingCategories = categories.filter((category) => category.type === form.type);

    const submitTransaction = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError("");
        try {
            await transactionService.create({
                ...form,
                amount: Number(form.amount),
                categoryId: Number(form.categoryId),
            });
            setShowModal(false);
            setForm({
                description: "", amount: "", transactionDate: new Date().toISOString().slice(0, 10),
                type: "EXPENSE", categoryId: "",
            });
            await load();
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Unable to add transaction.");
        } finally {
            setSaving(false);
        }
    };

    const currentDate = new Intl.DateTimeFormat("en-US", {
        weekday: "long", month: "long", day: "numeric", year: "numeric",
    }).format(new Date()).toUpperCase();

    return (
        <div className="dashboard-layout">
            <Sidebar />
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <p className="header-date">{currentDate}</p>
                        <h1>Dashboard</h1>
                        <p className="header-subtitle">Here's what's happening with your finances.</p>
                    </div>
                    <button className="add-transaction-btn" onClick={() => setShowModal(true)}>
                        <Plus size={18} /> Add Transaction
                    </button>
                </header>

                {error && <div className="page-error">{error}</div>}

                {loading ? (
                    <div className="loading-state">Loading your finances...</div>
                ) : (
                    <>
                        <section className="summary-grid">
                            <div className="summary-card">
                                <div className="summary-top"><span>Total Balance</span><div className="summary-icon balance-icon"><Wallet size={21} /></div></div>
                                <h2>{formatCurrency(summary.savings)}</h2><p className="summary-note">Your available balance</p>
                            </div>
                            <div className="summary-card">
                                <div className="summary-top"><span>Total Income</span><div className="summary-icon income-icon"><TrendingUp size={21} /></div></div>
                                <h2>{formatCurrency(summary.totalIncome)}</h2><p className="summary-note positive"><ArrowUpRight size={15} /> Income this period</p>
                            </div>
                            <div className="summary-card">
                                <div className="summary-top"><span>Total Expenses</span><div className="summary-icon expense-icon"><TrendingDown size={21} /></div></div>
                                <h2>{formatCurrency(summary.totalExpenses)}</h2><p className="summary-note negative"><ArrowDownRight size={15} /> Expenses this period</p>
                            </div>
                            <div className="summary-card">
                                <div className="summary-top"><span>Monthly Savings</span><div className="summary-icon savings-icon"><PiggyBank size={21} /></div></div>
                                <h2>{formatCurrency(summary.savings)}</h2><p className="summary-note positive">Income minus expenses</p>
                            </div>
                        </section>

                        <section className="charts-grid">
                            <div className="dashboard-panel cashflow-panel">
                                <div className="panel-heading"><div><h3>Cash Flow</h3><p>Income vs expenses</p></div><span className="panel-period">Monthly</span></div>
                                <div className="chart-container">
                                    {monthlyData.length ? (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={monthlyData}>
                                                <defs>
                                                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#16a37b" stopOpacity={0.3} /><stop offset="95%" stopColor="#16a37b" stopOpacity={0} /></linearGradient>
                                                    <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f06470" stopOpacity={0.3} /><stop offset="95%" stopColor="#f06470" stopOpacity={0} /></linearGradient>
                                                </defs>
                                                <CartesianGrid stroke="#283246" strokeDasharray="4 4" /><XAxis dataKey="month" stroke="#8994a8" /><YAxis stroke="#8994a8" tickFormatter={(v) => `${v / 1000}k`} />
                                                <Tooltip contentStyle={{ background: "#151b29", border: "1px solid #303b50", borderRadius: "8px" }} formatter={(value) => formatCurrency(value)} />
                                                <Area type="monotone" dataKey="income" stroke="#16a37b" fill="url(#incomeGradient)" strokeWidth={2} />
                                                <Area type="monotone" dataKey="expenses" stroke="#f06470" fill="url(#expenseGradient)" strokeWidth={2} />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    ) : <div className="empty-chart">No cash flow data yet</div>}
                                </div>
                                <div className="chart-legend"><span><i className="legend-income" /> Income</span><span><i className="legend-expense" /> Expenses</span></div>
                            </div>
                            <div className="dashboard-panel category-panel">
                                <div className="panel-heading"><div><h3>Expense Breakdown</h3><p>By category</p></div></div>
                                <div className="pie-container">
                                    {categoryData.length ? (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart><Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={65} outerRadius={95} paddingAngle={4}>{categoryData.map((item, index) => <Cell key={item.name} fill={colors[index % colors.length]} />)}</Pie><Tooltip formatter={(value) => formatCurrency(value)} contentStyle={{ background: "#151b29", border: "1px solid #303b50", borderRadius: "8px" }} /></PieChart>
                                        </ResponsiveContainer>
                                    ) : <div className="empty-chart">No expense categories</div>}
                                </div>
                                <div className="category-legend">{categoryData.map((item, index) => <div className="category-legend-item" key={item.name}><span><i style={{ background: colors[index % colors.length] }} />{item.name}</span><strong>{formatCurrency(item.value)}</strong></div>)}</div>
                            </div>
                        </section>

                        <section className="dashboard-panel transactions-panel">
                            <div className="panel-heading"><div><h3>Recent Transactions</h3><p>Your latest financial activity</p></div></div>
                            <div className="table-wrapper">
                                <table className="transactions-table"><thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th></tr></thead>
                                    <tbody>{transactions.slice(0, 5).map((transaction) => <tr key={transaction.id}><td>{transaction.description || "Untitled transaction"}</td><td><span className="category-badge">{transaction.categoryName}</span></td><td>{new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }).format(new Date(`${transaction.transactionDate}T00:00:00`))}</td><td className={transaction.type === "INCOME" ? "amount-income" : "amount-expense"}>{transaction.type === "INCOME" ? "+" : "-"}{formatCurrency(transaction.amount)}</td></tr>)}</tbody>
                                </table>
                            </div>
                            {!transactions.length && <div className="empty-state">No transactions yet. Add one to get started.</div>}
                        </section>
                    </>
                )}
            </main>

            {showModal && (
                <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setShowModal(false)}>
                    <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="add-title">
                        <div className="modal-heading"><h2 id="add-title">Add Transaction</h2><button type="button" className="icon-button" onClick={() => setShowModal(false)} aria-label="Close"><X size={20} /></button></div>
                        <form className="modal-form" onSubmit={submitTransaction}>
                            <label>Description<input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="e.g. Grocery shopping" required /></label>
                            <div className="form-row"><label>Amount<input type="number" min="0.01" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0.00" required /></label><label>Date<input type="date" value={form.transactionDate} onChange={(e) => setForm({ ...form, transactionDate: e.target.value })} required /></label></div>
                            <div className="form-row"><label>Type<select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value, categoryId: "" })}><option value="EXPENSE">Expense</option><option value="INCOME">Income</option></select></label><label>Category<select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} required><option value="">Select category</option>{matchingCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label></div>
                            <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowModal(false)}>Cancel</button><button type="submit" className="primary-button" disabled={saving || !matchingCategories.length}>{saving ? "Saving..." : "Add Transaction"}</button></div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Dashboard;
