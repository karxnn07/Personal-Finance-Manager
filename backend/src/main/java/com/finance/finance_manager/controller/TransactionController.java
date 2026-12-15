
package com.finance.finance_manager.controller;

import com.finance.finance_manager.dto.CreateTransactionRequest;
import com.finance.finance_manager.dto.TransactionResponse;
import com.finance.finance_manager.service.TransactionService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TransactionResponse create(
            @Valid @RequestBody CreateTransactionRequest request,
            Authentication authentication) {
        return transactionService.create(request, authentication.getName());
    }

    @GetMapping
    public List<TransactionResponse> getAll(Authentication authentication) {
        return transactionService.getAll(authentication.getName());
    }

    @GetMapping("/{id}")
    public TransactionResponse getById(
            @PathVariable Long id, Authentication authentication) {
        return transactionService.getById(id, authentication.getName());
    }

    @PutMapping("/{id}")
    public TransactionResponse update(
            @PathVariable Long id,
            @Valid @RequestBody CreateTransactionRequest request,
            Authentication authentication) {
        return transactionService.update(id, request, authentication.getName());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @PathVariable Long id, Authentication authentication) {
        transactionService.delete(id, authentication.getName());
    }

    @PostMapping("/bulk")
    @ResponseStatus(HttpStatus.CREATED)
    public List<TransactionResponse> bulkCreate(
            @Valid @RequestBody List<@Valid CreateTransactionRequest> requests,
            Authentication authentication) {
        return transactionService.bulkCreate(requests, authentication.getName());
    }

    @DeleteMapping("/bulk")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void bulkDelete(
            @RequestBody List<Long> ids,
            Authentication authentication) {
        transactionService.bulkDelete(ids, authentication.getName());
    }
}
