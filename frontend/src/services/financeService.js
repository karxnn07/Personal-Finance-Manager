import api from "./api";

export const dashboardService = {
    getSummary: () => api.get("/dashboard/summary"),
    getMonthly: () => api.get("/dashboard/monthly"),
    getCategoryExpenses: () => api.get("/dashboard/category-expenses"),
};

export const transactionService = {
    getAll: () => api.get("/transactions"),
    create: (transaction) => api.post("/transactions", transaction),
    update: (id, transaction) => api.put(`/transactions/${id}`, transaction),
    delete: (id) => api.delete(`/transactions/${id}`),
    bulkDelete: (ids) => api.delete("/transactions/bulk", { data: ids }),
};

export const categoryService = {
    getAll: () => api.get("/categories"),
    create: (category) => api.post("/categories", category),
    update: (id, category) => api.put(`/categories/${id}`, category),
    delete: (id) => api.delete(`/categories/${id}`),
};
