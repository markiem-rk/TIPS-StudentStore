// Dashboard Chart Generation and Interactivity
function initializeDashboard() {
    // Update metrics
    updateMetrics();
    
    // Create charts
    createCategoryChart();
    createStockStatusChart();
    createProfitMarginChart();
    createSalesChart();
    
    // Update alerts table
    updateLowStockAlerts();
    
    // Update category summary
    updateCategorySummary();
}

function updateMetrics() {
    const metrics = rawData.getMetrics();
    
    document.getElementById('total-products').textContent = metrics.totalProducts;
    document.getElementById('total-value').textContent = '¥' + metrics.totalValue.toLocaleString('ja-JP');
    document.getElementById('low-stock-items').textContent = metrics.lowStockItems;
    document.getElementById('avg-profit-margin').textContent = metrics.avgProfitMargin.toFixed(1) + '%';
}

function createCategoryChart() {
    const categoryData = rawData.getCategoryData();
    const chartDom = document.getElementById('category-chart');
    const myChart = echarts.init(chartDom);

    const option = {
        title: {
            text: 'Inventory by Category',
            left: 'center',
            top: '1%',
            textStyle: {
                color: '#5c5a5e',
                fontWeight: '700',
                fontSize: 16,
                fontFamily: 'Kanit'
            }
        },
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} items ({d}%)',
            backgroundColor: '#FFFFFF',
            borderColor: '#ffffff',
            textStyle: {
                color: '#7C705B'
            }
        },
        legend: {
            top: '12%',
            left: 'center',
            type: 'scroll',
            orient: 'horizontal',
            textStyle: {
                color: '#7C705B',
                fontSize: 11,
                fontFamily: 'Open Sans'
            }
        },
        series: [
            {
                name: 'Products',
                type: 'pie',
                radius: ['30%', '50%'],
                center: ['50%', '60%'],
                data: categoryData.map(cat => ({
                    value: cat.count,
                    name: cat.name
                })),
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                },
                label: {
                    show: false
                },
                itemStyle: {
                    borderRadius: 5,
                    borderColor: '#fff',
                    borderWidth: 2
                }
            }
        ],
        color: ['#253512', '#626b4f', '#a6ae94', '#705d45', '#9a8e76', '#361b05']
    };

    myChart.setOption(option);
    
    // Make chart responsive
    window.addEventListener('resize', function() {
        myChart.resize();
    });
}

function createStockStatusChart() {
    const statusData = rawData.getStockStatusData();
    const chartDom = document.getElementById('stock-status-chart');
    const myChart = echarts.init(chartDom);

    const option = {
        title: {
            text: 'Stock Status Overview',
            left: 'center',
            top: '1%',
            textStyle: {
                color: '#5c5a5e',
                fontWeight: '700',
                fontSize: 16,
                fontFamily: 'Kanit'
            }
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            backgroundColor: '#FFFFFF',
            borderColor: '#ffffff',
            textStyle: {
                color: '#7C705B'
            }
        },
        grid: {
            top: '35%',
            left: '5%',
            right: '5%',
            bottom: '10%',
            containLabel: true,
            borderColor: '#ffffff'
        },
        xAxis: {
            type: 'category',
            data: Object.keys(statusData),
            axisLine: {
                lineStyle: {
                    color: '#7C705B'
                }
            },
            axisLabel: {
                color: '#7C705B',
                fontFamily: 'Open Sans'
            },
            splitLine: {
                lineStyle: {
                    color: '#ffffff'
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: '#7C705B'
                }
            },
            axisLabel: {
                color: '#7C705B',
                fontFamily: 'Open Sans'
            },
            splitLine: {
                lineStyle: {
                    color: '#ffffff'
                }
            }
        },
        series: [
            {
                name: 'Products',
                type: 'bar',
                data: Object.values(statusData),
                itemStyle: {
                    color: function(params) {
                        const colors = {
                            0: '#28a745', // NORMAL - green
                            1: '#dc3545', // LOW STOCK - red
                            2: '#ffc107'  // OVERSTOCK - yellow
                        };
                        return colors[params.dataIndex] || '#626b4f';
                    },
                    borderRadius: [4, 4, 0, 0]
                },
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowColor: 'rgba(0, 0, 0, 0.3)'
                    }
                }
            }
        ]
    };

    myChart.setOption(option);
    
    window.addEventListener('resize', function() {
        myChart.resize();
    });
}

function createProfitMarginChart() {
    const profitData = rawData.getProfitMarginData();
    const chartDom = document.getElementById('profit-margin-chart');
    const myChart = echarts.init(chartDom);

    const option = {
        title: {
            text: 'Top 10 Products by Profit Margin',
            left: 'center',
            top: '1%',
            textStyle: {
                color: '#5c5a5e',
                fontWeight: '700',
                fontSize: 16,
                fontFamily: 'Kanit'
            }
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            backgroundColor: '#FFFFFF',
            borderColor: '#ffffff',
            textStyle: {
                color: '#7C705B'
            },
            formatter: function(params) {
                return params[0].name + '<br/>' + 
                       'Profit Margin: ' + params[0].value.toFixed(1) + '%';
            }
        },
        grid: {
            top: '35%',
            left: '5%',
            right: '5%',
            bottom: '10%',
            containLabel: true,
            borderColor: '#ffffff'
        },
        xAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: '#7C705B'
                }
            },
            axisLabel: {
                color: '#7C705B',
                fontFamily: 'Open Sans',
                formatter: '{value}%'
            },
            splitLine: {
                lineStyle: {
                    color: '#ffffff'
                }
            }
        },
        yAxis: {
            type: 'category',
            data: profitData.map(item => item.name),
            axisLine: {
                lineStyle: {
                    color: '#7C705B'
                }
            },
            axisLabel: {
                color: '#7C705B',
                fontFamily: 'Open Sans',
                fontSize: 10
            },
            splitLine: {
                lineStyle: {
                    color: '#ffffff'
                }
            }
        },
        series: [
            {
                name: 'Profit Margin',
                type: 'bar',
                data: profitData.map(item => item.margin),
                itemStyle: {
                    color: '#626b4f',
                    borderRadius: [0, 4, 4, 0]
                },
                emphasis: {
                    itemStyle: {
                        color: '#253512',
                        shadowBlur: 10,
                        shadowColor: 'rgba(0, 0, 0, 0.3)'
                    }
                }
            }
        ]
    };

    myChart.setOption(option);
    
    window.addEventListener('resize', function() {
        myChart.resize();
    });
}

function createSalesChart() {
    const salesData = rawData.getTopSellingCategories();
    const chartDom = document.getElementById('sales-chart');
    const myChart = echarts.init(chartDom);

    const option = {
        title: {
            text: 'Sales by Category',
            left: 'center',
            top: '1%',
            textStyle: {
                color: '#5c5a5e',
                fontWeight: '700',
                fontSize: 16,
                fontFamily: 'Kanit'
            }
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            backgroundColor: '#FFFFFF',
            borderColor: '#ffffff',
            textStyle: {
                color: '#7C705B'
            },
            formatter: function(params) {
                return params[0].name + '<br/>' + 
                       'Sales: ¥' + params[0].value.toLocaleString('ja-JP');
            }
        },
        grid: {
            top: '35%',
            left: '5%',
            right: '5%',
            bottom: '10%',
            containLabel: true,
            borderColor: '#ffffff'
        },
        xAxis: {
            type: 'category',
            data: salesData.map(item => item.category),
            axisLine: {
                lineStyle: {
                    color: '#7C705B'
                }
            },
            axisLabel: {
                color: '#7C705B',
                fontFamily: 'Open Sans',
                rotate: 45
            },
            splitLine: {
                lineStyle: {
                    color: '#ffffff'
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: '#7C705B'
                }
            },
            axisLabel: {
                color: '#7C705B',
                fontFamily: 'Open Sans',
                formatter: '¥{value}'
            },
            splitLine: {
                lineStyle: {
                    color: '#ffffff'
                }
            }
        },
        series: [
            {
                name: 'Sales',
                type: 'bar',
                data: salesData.map(item => item.sales),
                itemStyle: {
                    color: '#a6ae94',
                    borderRadius: [4, 4, 0, 0]
                },
                emphasis: {
                    itemStyle: {
                        color: '#705d45',
                        shadowBlur: 10,
                        shadowColor: 'rgba(0, 0, 0, 0.3)'
                    }
                }
            }
        ]
    };

    myChart.setOption(option);
    
    window.addEventListener('resize', function() {
        myChart.resize();
    });
}

function updateLowStockAlerts() {
    const lowStockItems = rawData.getLowStockItems();
    const tableBody = document.getElementById('low-stock-table-body');
    
    if (lowStockItems.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #28a745; font-weight: 600;">✅ All items are adequately stocked!</td></tr>';
        return;
    }
    
    tableBody.innerHTML = lowStockItems.map(item => `
        <tr>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td class="low-stock">${item.currentStock}</td>
            <td>${item.minStock}</td>
        </tr>
    `).join('');
}

function updateCategorySummary() {
    const categoryData = rawData.getCategoryData();
    const tableBody = document.getElementById('category-summary-body');
    
    tableBody.innerHTML = categoryData.map(cat => `
        <tr>
            <td>${cat.name}</td>
            <td>${cat.count}</td>
            <td>¥${cat.totalValue.toLocaleString('ja-JP')}</td>
            <td>${cat.totalStock}</td>
        </tr>
    `).join('');
}

// Barcode scanner simulation function
function simulateBarcodeScanner() {
    const barcodes = rawData.inventory.map(item => item.barcode);
    const randomBarcode = barcodes[Math.floor(Math.random() * barcodes.length)];
    const product = rawData.inventory.find(item => item.barcode === randomBarcode);
    
    if (product) {
        alert(`Scanned Product:\n${product.name}\nPrice: ¥${product.sellingPrice.toLocaleString('ja-JP')}\nStock: ${product.currentStock}`);
    }
}

// Export functions to global scope
window.initializeDashboard = initializeDashboard;
window.simulateBarcodeScanner = simulateBarcodeScanner;
window.drawChart = function(containerId, chartType, data) {
    // Generic chart drawing function for Excel integration
    const chartDom = document.getElementById(containerId);
    const myChart = echarts.init(chartDom);
    
    let option = {};
    
    switch(chartType) {
        case 'pie':
            option = {
                series: [{
                    type: 'pie',
                    data: data,
                    radius: ['30%', '50%'],
                    center: ['50%', '50%']
                }]
            };
            break;
        case 'bar':
            option = {
                xAxis: { type: 'category', data: data.categories },
                yAxis: { type: 'value' },
                series: [{ type: 'bar', data: data.values }]
            };
            break;
    }
    
    myChart.setOption(option);
    return myChart;
};