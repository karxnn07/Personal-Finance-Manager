
package com.finance.finance_manager.service;

import com.finance.finance_manager.dto.CreateTransactionRequest;
import com.finance.finance_manager.dto.TransactionResponse;
import com.finance.finance_manager.entity.*;
import com.finance.finance_manager.enums.TransactionType;
import com.finance.finance_manager.repository.*;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;

    public TransactionService(
            TransactionRepository transactionRepository,
            UserRepository userRepository,
            CategoryRepository categoryRepository) {
        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
    }

    @Transactional
    public TransactionResponse create(
            CreateTransactionRequest request, String email) {

        User user = getUser(email);
        Category category = getCategory(request.getCategoryId(), email);

        validateCategoryType(category, request.getType());

        Transaction transaction = new Transaction();
        transaction.setAmount(request.getAmount());
        transaction.setDescription(request.getDescription());
        transaction.setTransactionDate(request.getTransactionDate());
        transaction.setType(request.getType());
        transaction.setUser(user);
        transaction.setCategory(category);

        return map(transactionRepository.save(transaction));
    }

    public List<TransactionResponse> getAll(String email) {
        return transactionRepository
                .findAllByUser_EmailOrderByTransactionDateDesc(email)
                .stream().map(this::map).toList();
    }

    public TransactionResponse getById(Long id, String email) {
        return map(getTransaction(id, email));
    }

    @Transactional
    public TransactionResponse update(
            Long id, CreateTransactionRequest request, String email) {

        Transaction transaction = getTransaction(id, email);
        Category category = getCategory(request.getCategoryId(), email);

        validateCategoryType(category, request.getType());

        transaction.setAmount(request.getAmount());
        transaction.setDescription(request.getDescription());
        transaction.setTransactionDate(request.getTransactionDate());
        transaction.setType(request.getType());
        transaction.setCategory(category);

        return map(transactionRepository.save(transaction));
    }

    @Transactional
    public void delete(Long id, String email) {
        transactionRepository.delete(getTransaction(id, email));
    }

    @Transactional
    public List<TransactionResponse> bulkCreate(
            List<CreateTransactionRequest> requests, String email) {

        User user = getUser(email);

        List<Transaction> transactions = requests.stream().map(request -> {
            Category category = getCategory(request.getCategoryId(), email);
            validateCategoryType(category, request.getType());

            Transaction transaction = new Transaction();
            transaction.setAmount(request.getAmount());
            transaction.setDescription(request.getDescription());
            transaction.setTransactionDate(request.getTransactionDate());
            transaction.setType(request.getType());
            transaction.setUser(user);
            transaction.setCategory(category);

            return transaction;
        }).toList();

        return transactionRepository.saveAll(transactions)
                .stream().map(this::map).toList();
    }

    @Transactional
    public void bulkDelete(List<Long> ids, String email) {

        List<Transaction> transactions =
                transactionRepository.findAllByIdInAndUser_Email(ids, email);

        if (transactions.size() != ids.stream().distinct().count()) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "One or more transactions not found");
        }

        transactionRepository.deleteAll(transactions);
    }

    private User getUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));
    }

    private Category getCategory(Long id, String email) {
        return categoryRepository.findByIdAndUser_Email(id, email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"));
    }

    private Transaction getTransaction(Long id, String email) {
        return transactionRepository.findByIdAndUser_Email(id, email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Transaction not found"));
    }

    private void validateCategoryType(
            Category category, TransactionType type) {

        if (category.getType() != type) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Category type must match transaction type");
        }
    }

    private TransactionResponse map(Transaction transaction) {
        return new TransactionResponse(
                transaction.getId(),
                transaction.getAmount(),
                transaction.getDescription(),
                transaction.getTransactionDate(),
                transaction.getType(),
                transaction.getCategory().getId(),
                transaction.getCategory().getName()
        );
    }
}
