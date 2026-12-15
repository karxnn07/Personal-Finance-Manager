
package com.finance.finance_manager.dto;

import java.math.BigDecimal;

public class MonthlySummaryResponse {

    private int month;
    private int year;
    private BigDecimal income;
    private BigDecimal expenses;
    private BigDecimal savings;

    public MonthlySummaryResponse(
            int month, int year,
            BigDecimal income, BigDecimal expenses) {
        this.month = month;
        this.year = year;
        this.income = income;
        this.expenses = expenses;
        this.savings = income.subtract(expenses);
    }

    public int getMonth() { return month; }
    public int getYear() { return year; }
    public BigDecimal getIncome() { return income; }
    public BigDecimal getExpenses() { return expenses; }
    public BigDecimal getSavings() { return savings; }
}
