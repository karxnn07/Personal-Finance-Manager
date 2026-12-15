
package com.finance.finance_manager.service;

import com.finance.finance_manager.dto.*;
import com.finance.finance_manager.enums.TransactionType;
import com.finance.finance_manager.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.*;

@Service
public class DashboardService {

    private final TransactionRepository transactionRepository;

    public DashboardService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    public DashboardSummaryResponse getSummary(String email) {

        BigDecimal income = transactionRepository.getTotalByType(
                email, TransactionType.INCOME);

        BigDecimal expenses = transactionRepository.getTotalByType(
                email, TransactionType.EXPENSE);

        return new DashboardSummaryResponse(
                income, expenses, income.subtract(expenses));
    }

    public List<CategoryExpenseResponse> getCategoryExpenses(String email) {
        return transactionRepository.getCategoryExpenses(email);
    }

    public List<MonthlySummaryResponse> getMonthlySummary(String email) {

        Map<String, BigDecimal[]> monthlyData = new TreeMap<>();

        for (Object[] row : transactionRepository.getMonthlyTotals(email)) {

            int year = ((Number) row[0]).intValue();
            int month = ((Number) row[1]).intValue();
            TransactionType type = (TransactionType) row[2];
            BigDecimal amount = (BigDecimal) row[3];

            String key = String.format("%04d-%02d", year, month);

            BigDecimal[] totals = monthlyData.computeIfAbsent(
                    key, k -> new BigDecimal[]{
                            BigDecimal.ZERO, BigDecimal.ZERO
                    });

            if (type == TransactionType.INCOME) {
                totals[0] = amount;
            } else {
                totals[1] = amount;
            }
        }

        List<MonthlySummaryResponse> result = new ArrayList<>();

        monthlyData.forEach((key, totals) -> {
            String[] parts = key.split("-");
            result.add(new MonthlySummaryResponse(
                    Integer.parseInt(parts[1]),
                    Integer.parseInt(parts[0]),
                    totals[0],
                    totals[1]
            ));
        });

        return result;
    }
}
