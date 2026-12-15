
package com.finance.finance_manager.repository;

import com.finance.finance_manager.dto.CategoryExpenseResponse;
import com.finance.finance_manager.entity.Transaction;
import com.finance.finance_manager.enums.TransactionType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface TransactionRepository
        extends JpaRepository<Transaction, Long> {

    // Get all transactions belonging to a user
    List<Transaction> findAllByUser_EmailOrderByTransactionDateDesc(
            String email
    );

    // Get a specific transaction belonging to a user
    Optional<Transaction> findByIdAndUser_Email(
            Long id, String email
    );

    // Find multiple transactions belonging to a user
    List<Transaction> findAllByIdInAndUser_Email(
            List<Long> ids, String email
    );

    // Calculate total income or expenses
    @Query("""
        SELECT COALESCE(SUM(t.amount), 0)
        FROM Transaction t
        WHERE t.user.email = :email
        AND t.type = :type
    """)
    BigDecimal getTotalByType(
            @Param("email") String email,
            @Param("type") TransactionType type
    );

    // Calculate expenses category-wise
    @Query("""
        SELECT new com.finance.finance_manager.dto.CategoryExpenseResponse(
            t.category.id,
            t.category.name,
            SUM(t.amount)
        )
        FROM Transaction t
        WHERE t.user.email = :email
        AND t.type = com.finance.finance_manager.enums.TransactionType.EXPENSE
        GROUP BY t.category.id, t.category.name
        ORDER BY SUM(t.amount) DESC
    """)
    List<CategoryExpenseResponse> getCategoryExpenses(
            @Param("email") String email
    );

    // Calculate monthly income and expenses
    @Query("""
        SELECT
            YEAR(t.transactionDate),
            MONTH(t.transactionDate),
            t.type,
            SUM(t.amount)
        FROM Transaction t
        WHERE t.user.email = :email
        GROUP BY YEAR(t.transactionDate),
                 MONTH(t.transactionDate),
                 t.type
        ORDER BY YEAR(t.transactionDate),
                 MONTH(t.transactionDate)
    """)
    List<Object[]> getMonthlyTotals(
            @Param("email") String email
    );
}

