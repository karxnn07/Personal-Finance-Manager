
package com.finance.finance_manager.dto;

import com.finance.finance_manager.enums.TransactionType;
import java.math.BigDecimal;
import java.time.LocalDate;

public class TransactionResponse {

    private Long id;
    private BigDecimal amount;
    private String description;
    private LocalDate transactionDate;
    private TransactionType type;
    private Long categoryId;
    private String categoryName;

    public TransactionResponse(Long id, BigDecimal amount,
                               String description, LocalDate transactionDate,
                               TransactionType type, Long categoryId,
                               String categoryName) {
        this.id = id;
        this.amount = amount;
        this.description = description;
        this.transactionDate = transactionDate;
        this.type = type;
        this.categoryId = categoryId;
        this.categoryName = categoryName;
    }

    public Long getId() { return id; }
    public BigDecimal getAmount() { return amount; }
    public String getDescription() { return description; }
    public LocalDate getTransactionDate() { return transactionDate; }
    public TransactionType getType() { return type; }
    public Long getCategoryId() { return categoryId; }
    public String getCategoryName() { return categoryName; }
}
