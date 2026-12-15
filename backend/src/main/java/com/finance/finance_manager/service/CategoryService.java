package com.finance.finance_manager.service;

import com.finance.finance_manager.dto.CategoryResponse;
import com.finance.finance_manager.dto.CreateCategoryRequest;
import com.finance.finance_manager.entity.Category;
import com.finance.finance_manager.entity.User;
import com.finance.finance_manager.repository.CategoryRepository;
import com.finance.finance_manager.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;

    public CategoryService(CategoryRepository categoryRepository,
                           UserRepository userRepository) {
        this.categoryRepository = categoryRepository;
        this.userRepository = userRepository;
    }

    public CategoryResponse createCategory(String email,
                                           CreateCategoryRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        Category category = new Category();
        category.setName(request.getName());
        category.setType(request.getType());
        category.setUser(user);

        Category savedCategory = categoryRepository.save(category);

        return mapToResponse(savedCategory);
    }

    public List<CategoryResponse> getAllCategories(String email) {

        return categoryRepository
                .findAllByUser_EmailOrderByNameAsc(email)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public CategoryResponse getCategoryById(Long id, String email) {

        Category category = findCategory(id, email);

        return mapToResponse(category);
    }

    @Transactional
    public CategoryResponse updateCategory(Long id, String email,
                                           CreateCategoryRequest request) {

        Category category = findCategory(id, email);

        category.setName(request.getName());
        category.setType(request.getType());

        return mapToResponse(categoryRepository.save(category));
    }

    public void deleteCategory(Long id, String email) {

        Category category = findCategory(id, email);

        categoryRepository.delete(category);
    }

    private Category findCategory(Long id, String email) {

        return categoryRepository.findByIdAndUser_Email(id, email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Category not found"));
    }

    private CategoryResponse mapToResponse(Category category) {

        return new CategoryResponse(
                category.getId(),
                category.getName(),
                category.getType()
        );
    }
}