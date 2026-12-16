import { useEffect, useState } from "react";
import { BarChart3, Download } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { dashboardService, transactionService } from "../services/financeService";

const formatCurrency = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(value || 0));

export default function Reports() {
    const [summary, setSummary] = useState({ totalIncome: 0, totalExpenses: 0, savings: 0 });
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        Promise.all([dashboardService.getSummary(), transactionService.getAll()])
            .then(([summaryRes, transactionsRes]) => { setSummary(summaryRes.data); setTransactions(transactionsRes.data); })
            .catch((err) => setError(err.response?.data?.message || "Unable to load report data."))
            .finally(() => setLoading(false));
    }, []);

    const exportCsv = () => {
        const rows = [["Description", "Category", "Type", "Date", "Amount"], ...transactions.map((item) => [item.description || "", item.categoryName, item.type, item.transactionDate, item.amount])];
        const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
        const link = document.createElement("a");
        link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
        link.download = "fintrack-transactions.csv"; link.click(); URL.revokeObjectURL(link.href);
    };

    return (
        <div className="dashboard-layout"><Sidebar /><main className="dashboard-main">
            <header className="dashboard-header"><div><p className="header-date">INSIGHTS</p><h1>Reports</h1><p className="header-subtitle">Review your financial performance.</p></div><button className="add-transaction-btn" onClick={exportCsv} disabled={!transactions.length}><Download size={18} /> Export CSV</button></header>
            {error && <div className="page-error">{error}</div>}
            {loading ? <div className="loading-state">Generating report...</div> : <>
                <section className="summary-grid report-summary"><div className="summary-card"><div className="summary-top"><span>Net Savings</span><div className="summary-icon savings-icon"><BarChart3 size={21} /></div></div><h2>{formatCurrency(summary.savings)}</h2></div><div className="summary-card"><div className="summary-top"><span>Total Income</span><div className="summary-icon income-icon"><BarChart3 size={21} /></div></div><h2>{formatCurrency(summary.totalIncome)}</h2></div><div className="summary-card"><div className="summary-top"><span>Total Expenses</span><div className="summary-icon expense-icon"><BarChart3 size={21} /></div></div><h2>{formatCurrency(summary.totalExpenses)}</h2></div></section>
                <section className="dashboard-panel"><div className="panel-heading"><div><h3>Transaction Summary</h3><p>{transactions.length} recorded transactions</p></div></div><div className="table-wrapper"><table className="transactions-table"><thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th></tr></thead><tbody>{transactions.map((item) => <tr key={item.id}><td>{item.description || "Untitled transaction"}</td><td><span className="category-badge">{item.categoryName}</span></td><td>{item.transactionDate}</td><td className={item.type === "INCOME" ? "amount-income" : "amount-expense"}>{item.type === "INCOME" ? "+" : "-"}{formatCurrency(item.amount)}</td></tr>)}</tbody></table></div>{!transactions.length && <div className="empty-state">No data available for reports.</div>}</section>
            </>}
        </main></div>
    );
}
