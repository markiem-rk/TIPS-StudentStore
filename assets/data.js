// Student Store Single Item Example - Yen Currency
const rawData = {
    // Single item inventory example with Yen pricing
    inventory: [
        {
            id: "F001", name: "Coca Cola (350ml can)", category: "Canned Beverages", 
            barcode: "049000028911", supplier: "Coca Cola Japan", costPrice: 120, 
            sellingPrice: 200, currentStock: 50, minStock: 10, maxStock: 100,
            location: "Cooler 1", lastRestocked: "2024-11-25", expiryDate: "2025-06-15",
            profitMargin: 40.0, stockStatus: "NORMAL", totalValue: 6000
        }
    ],

    // Sample transaction data for the single item
    transactions: [
        { date: "2024-12-02", productId: "F001", productName: "Coca Cola (350ml can)", type: "SALE", quantity: 3, unitPrice: 200, total: 600, notes: "Lunch break" },
        { date: "2024-12-01", productId: "F001", productName: "Coca Cola (350ml can)", type: "SALE", quantity: 2, unitPrice: 200, total: 400, notes: "After school" },
        { date: "2024-11-30", productId: "F001", productName: "Coca Cola (350ml can)", type: "RESTOCK", quantity: 20, unitPrice: 120, total: 2400, notes: "Weekly restock" }
    ],

    // Analytics calculations
    getMetrics: function() {
        const totalProducts = this.inventory.length;
        const totalValue = this.inventory.reduce((sum, item) => sum + item.totalValue, 0);
        const lowStockItems = this.inventory.filter(item => item.currentStock <= item.minStock).length;
        const avgProfitMargin = this.inventory.reduce((sum, item) => sum + item.profitMargin, 0) / totalProducts;
        
        return {
            totalProducts,
            totalValue,
            lowStockItems,
            avgProfitMargin
        };
    },

    getCategoryData: function() {
        const categories = {};
        this.inventory.forEach(item => {
            if (!categories[item.category]) {
                categories[item.category] = {
                    name: item.category,
                    count: 0,
                    totalValue: 0,
                    totalStock: 0
                };
            }
            categories[item.category].count++;
            categories[item.category].totalValue += item.totalValue;
            categories[item.category].totalStock += item.currentStock;
        });
        return Object.values(categories);
    },

    getStockStatusData: function() {
        const statusCounts = { 'NORMAL': 0, 'LOW STOCK': 0, 'OVERSTOCK': 0 };
        this.inventory.forEach(item => {
            if (item.currentStock <= item.minStock) {
                statusCounts['LOW STOCK']++;
            } else if (item.currentStock >= item.maxStock) {
                statusCounts['OVERSTOCK']++;
            } else {
                statusCounts['NORMAL']++;
            }
        });
        return statusCounts;
    },

    getLowStockItems: function() {
        return this.inventory.filter(item => item.currentStock <= item.minStock);
    },

    getTopSellingCategories: function() {
        const salesByCategory = {};
        this.transactions.filter(t => t.type === 'SALE').forEach(transaction => {
            const item = this.inventory.find(i => i.id === transaction.productId);
            if (item) {
                if (!salesByCategory[item.category]) {
                    salesByCategory[item.category] = 0;
                }
                salesByCategory[item.category] += transaction.total;
            }
        });
        
        return Object.entries(salesByCategory)
            .map(([category, sales]) => ({ category, sales }))
            .sort((a, b) => b.sales - a.sales);
    },

    getProfitMarginData: function() {
        return this.inventory.map(item => ({
            name: item.name.length > 25 ? item.name.substring(0, 25) + '...' : item.name,
            margin: item.profitMargin,
            category: item.category
        })).sort((a, b) => b.margin - a.margin);
    }
};

// Expose data to global scope
window.rawData = rawData;