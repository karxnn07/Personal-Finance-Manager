
import {
    Wallet,
    TrendingUp,
    TrendingDown,
    PiggyBank,
    ArrowUpRight,
    ArrowDownRight,
    Plus,
} from "lucide-react";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
} from "recharts";

import Sidebar from "../components/Sidebar";

const monthlyData = [
    { month: "Jul", income: 25000, expenses: 14000 },
    { month: "Aug", income: 30000, expenses: 18000 },
    { month: "Sep", income: 28000, expenses: 16000 },
    { month: "Oct", income: 35000, expenses: 22000 },
    { month: "Nov", income: 32000, expenses: 19000 },
    { month: "Dec", income: 40000, expenses: 24000 },
];

const categoryData = [
    { name: "Food", value: 8500 },
    { name: "Transport", value: 4000 },
    { name: "Shopping", value: 6500 },
    { name: "Bills", value: 5000 },
    { name: "Others", value: 3000 },
];

const colors = ["#16a37b", "#3b82f6", "#a78bfa", "#f59e0b", "#ef6475"];

const transactions = [
    { name: "Grocery Shopping", category: "Food", date: "Dec 14, 2026", amount: -2500 },
    { name: "Monthly Salary", category: "Income", date: "Dec 12, 2026", amount: 35000 },
    { name: "Electricity Bill", category: "Bills", date: "Dec 10, 2026", amount: -1800 },
    { name: "Cab Booking", category: "Transport", date: "Dec 09, 2026", amount: -450 },
    { name: "Freelance Work", category: "Income", date: "Dec 07, 2026", amount: 5000 },
];

function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(value);
}

function Dashboard() {
    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <p className="header-date">MONDAY, DECEMBER 15, 2026</p>
                        <h1>Dashboard</h1>
                        <p className="header-subtitle">
                            Here's what's happening with your finances.
                        </p>
                    </div>

                    <button className="add-transaction-btn">
                        <Plus size={18} />
                        Add Transaction
                    </button>
                </header>

                <section className="summary-grid">
                    <div className="summary-card">
                        <div className="summary-top">
                            <span>Total Balance</span>
                            <div className="summary-icon balance-icon">
                                <Wallet size={21} />
                            </div>
                        </div>
                        <h2>{formatCurrency(78500)}</h2>
                        <p className="summary-note">Your available balance</p>
                    </div>

                    <div className="summary-card">
                        <div className="summary-top">
                            <span>Total Income</span>
                            <div className="summary-icon income-icon">
                                <TrendingUp size={21} />
                            </div>
                        </div>
                        <h2>{formatCurrency(40000)}</h2>
                        <p className="summary-note positive">
                            <ArrowUpRight size={15} /> Income this month
                        </p>
                    </div>

                    <div className="summary-card">
                        <div className="summary-top">
                            <span>Total Expenses</span>
                            <div className="summary-icon expense-icon">
                                <TrendingDown size={21} />
                            </div>
                        </div>
                        <h2>{formatCurrency(24500)}</h2>
                        <p className="summary-note negative">
                            <ArrowDownRight size={15} /> Expenses this month
                        </p>
                    </div>

                    <div className="summary-card">
                        <div className="summary-top">
                            <span>Monthly Savings</span>
                            <div className="summary-icon savings-icon">
                                <PiggyBank size={21} />
                            </div>
                        </div>
                        <h2>{formatCurrency(15500)}</h2>
                        <p className="summary-note positive">Income minus expenses</p>
                    </div>
                </section>

                <section className="charts-grid">
                    <div className="dashboard-panel cashflow-panel">
                        <div className="panel-heading">
                            <div>
                                <h3>Cash Flow</h3>
                                <p>Income vs expenses</p>
                            </div>
                            <span className="panel-period">Last 6 months</span>
                        </div>

                        <div className="chart-container">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={monthlyData}>
                                    <defs>
                                        <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#16a37b" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#16a37b" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#f06470" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#f06470" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>

                                    <CartesianGrid stroke="#283246" strokeDasharray="4 4" />
                                    <XAxis dataKey="month" stroke="#8994a8" />
                                    <YAxis stroke="#8994a8" tickFormatter={(v) => `${v / 1000}k`} />
                                    <Tooltip
                                        contentStyle={{
                                            background: "#151b29",
                                            border: "1px solid #303b50",
                                            borderRadius: "8px",
                                        }}
                                        formatter={(value) => formatCurrency(value)}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="income"
                                        stroke="#16a37b"
                                        fill="url(#incomeGradient)"
                                        strokeWidth={2}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="expenses"
                                        stroke="#f06470"
                                        fill="url(#expenseGradient)"
                                        strokeWidth={2}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="chart-legend">
                            <span><i className="legend-income" /> Income</span>
                            <span><i className="legend-expense" /> Expenses</span>
                        </div>
                    </div>

                    <div className="dashboard-panel category-panel">
                        <div className="panel-heading">
                            <div>
                                <h3>Expense Breakdown</h3>
                                <p>By category</p>
                            </div>
                        </div>

                        <div className="pie-container">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        dataKey="value"
                                        nameKey="name"
                                        innerRadius={65}
                                        outerRadius={95}
                                        paddingAngle={4}
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={entry.name} fill={colors[index]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value) => formatCurrency(value)}
                                        contentStyle={{
                                            background: "#151b29",
                                            border: "1px solid #303b50",
                                            borderRadius: "8px",
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="category-legend">
                            {categoryData.map((item, index) => (
                                <div className="category-legend-item" key={item.name}>
                  <span>
                    <i style={{ background: colors[index] }} />
                      {item.name}
                  </span>
                                    <strong>{formatCurrency(item.value)}</strong>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="dashboard-panel transactions-panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Recent Transactions</h3>
                            <p>Your latest financial activity</p>
                        </div>
                        <button className="view-all-btn">View all</button>
                    </div>

                    <div className="table-wrapper">
                        <table className="transactions-table">
                            <thead>
                            <tr>
                                <th>TRANSACTION</th>
                                <th>CATEGORY</th>
                                <th>DATE</th>
                                <th>AMOUNT</th>
                            </tr>
                            </thead>

                            <tbody>
                            {transactions.map((transaction, index) => (
                                <tr key={index}>
                                    <td>{transaction.name}</td>
                                    <td>
                      <span className="category-badge">
                        {transaction.category}
                      </span>
                                    </td>
                                    <td>{transaction.date}</td>
                                    <td className={transaction.amount > 0 ? "amount-income" : "amount-expense"}>
                                        {transaction.amount > 0 ? "+" : ""}
                                        {formatCurrency(transaction.amount)}
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Dashboard;
