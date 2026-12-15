package com.finance.finance_manager.controller;

import com.finance.finance_manager.dto.CategoryResponse;
import com.finance.finance_manager.dto.CreateCategoryRequest;
import com.finance.finance_manager.service.CategoryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/categories")
public class CategoryController {

    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @PostMapping
    public ResponseEntity<CategoryResponse> createCategory(
            @Valid @RequestBody CreateCategoryRequest request,
            Authentication authentication) {

        CategoryResponse response = categoryService.createCategory(
                authentication.getName(), request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<CategoryResponse>> getAllCategories(
            Authentication authentication) {

        return ResponseEntity.ok(
                categoryService.getAllCategories(authentication.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<CategoryResponse> getCategoryById(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                categoryService.getCategoryById(id, authentication.getName()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CategoryResponse> updateCategory(
            @PathVariable Long id,
            @Valid @RequestBody CreateCategoryRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(
                categoryService.updateCategory(
                        id, authentication.getName(), request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(
            @PathVariable Long id,
            Authentication authentication) {

        categoryService.deleteCategory(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}