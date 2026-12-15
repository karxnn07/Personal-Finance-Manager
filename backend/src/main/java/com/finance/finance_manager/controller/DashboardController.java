
package com.finance.finance_manager.controller;

import com.finance.finance_manager.dto.*;
import com.finance.finance_manager.service.DashboardService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/summary")
    public DashboardSummaryResponse getSummary(Authentication authentication) {
        return dashboardService.getSummary(authentication.getName());
    }

    @GetMapping("/monthly")
    public List<MonthlySummaryResponse> getMonthlySummary(
            Authentication authentication) {
        return dashboardService.getMonthlySummary(authentication.getName());
    }

    @GetMapping("/category-expenses")
    public List<CategoryExpenseResponse> getCategoryExpenses(
            Authentication authentication) {
        return dashboardService.getCategoryExpenses(authentication.getName());
    }
}
