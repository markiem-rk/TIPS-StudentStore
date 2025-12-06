# Student Store Inventory System - Single Item Example (Yen Currency)

## 📋 Overview
This is a simplified inventory management system demonstration using **Japanese Yen (¥)** currency with **one example product** to show you the system structure. Perfect for understanding how the system works before adding your own products.

## 📁 Files Included
- **Student_Store_Inventory.xlsx** - Excel workbook with Yen formatting
- **index.html** - Interactive web dashboard
- **assets/** - Dashboard support files
- **USER_GUIDE.md** - This guide

## 🥤 Example Product
**Coca Cola (350ml can)**
- **Product ID**: F001
- **Cost Price**: ¥120
- **Selling Price**: ¥200
- **Profit Margin**: 40%
- **Current Stock**: 50 cans
- **Location**: Cooler 1
- **Supplier**: Coca Cola Japan

## 🗂️ Excel Workbook Structure

### 1. Inventory Master Sheet
- Single product example with Yen currency formatting
- Automatic profit margin calculation: `(¥200-¥120)/¥200 = 40%`
- Stock status monitoring (NORMAL/LOW STOCK/OVERSTOCK)
- Total value calculation: `50 cans × ¥120 = ¥6,000`

### 2. Transactions Sheet
Sample transactions in Yen:
- **Sale**: 3 cans × ¥200 = ¥600 (Lunch break)
- **Sale**: 2 cans × ¥200 = ¥400 (After school)
- **Restock**: 20 cans × ¥120 = ¥2,400 (Weekly restock)

### 3. Dashboard Sheet
Key metrics for single item:
- **Total Products**: 1
- **Total Inventory Value**: ¥6,000
- **Low Stock Items**: 0
- **Average Profit Margin**: 40.0%

### 4. Reports Sheet
Category analysis showing:
- **Canned Beverages**: 1 item, ¥6,000 value, 40% margin

### 5. Settings Sheet
System configuration with Yen-appropriate settings

## 🌐 Interactive Dashboard Features

### Real-time Metrics (Yen Currency)
- **Total Value**: ¥6,000 displayed with proper Yen formatting
- **Profit Analysis**: 40% margin visualization
- **Stock Status**: Normal stock level indicator
- **Category Breakdown**: Single beverage category

### Charts & Analytics
- **Category Distribution**: 100% Canned Beverages
- **Stock Status**: All items normal
- **Profit Margin**: Single item at 40%
- **Sales Performance**: Recent transaction history

## 🔧 How to Customize for Your Store

### Adding More Products
1. **Open Excel file**
2. **Go to Inventory Master sheet**
3. **Add new rows** with your products:
   ```
   F002, Your Product Name, Category, Barcode, Supplier, 
   Cost (¥), Selling Price (¥), Stock, Min, Max, Location
   ```

### Yen Currency Features
- **Automatic formatting**: All prices display as ¥1,000 format
- **Japanese locale**: Numbers formatted for Japanese market
- **No decimal places**: Yen typically doesn't use decimals
- **Proper calculations**: All formulas work with Yen values

### Example Pricing Structure
```
Cost Price: ¥120 → Selling Price: ¥200 = 40% margin
Cost Price: ¥80  → Selling Price: ¥150 = 46.7% margin
Cost Price: ¥200 → Selling Price: ¥300 = 33.3% margin
```

## 📱 Mobile Access
- **Dashboard URL**: Works on smartphones/tablets
- **Yen formatting**: Displays correctly on all devices
- **Barcode simulation**: Test scanning functionality
- **Responsive design**: Adapts to screen size

## 🚀 Getting Started

### For Google Drive (School Setup)
1. **Upload Excel file** to Google Drive
2. **Convert to Google Sheets** (maintains Yen formatting)
3. **Share with team** members
4. **Host dashboard** on GitHub Pages or Google Sites
5. **Train users** on single-item example

### Daily Operations
1. **Check stock levels** (currently 50 cans)
2. **Record sales** in Transactions sheet
3. **Monitor profit** (¥80 profit per can)
4. **Restock when needed** (minimum 10 cans)

## 🔄 Expanding the System

### Adding Categories
- **Snacks**: Chips, candy, etc.
- **Food**: Instant meals, sandwiches
- **Beverages**: More drink varieties
- **Utensils**: Disposable items

### Scaling Up
1. **Copy the structure** of the Coca Cola example
2. **Use sequential IDs**: F002, F003, F004...
3. **Maintain Yen formatting** throughout
4. **Update dashboard data** as needed

## 💡 Key Benefits of This Example

### Learning Tool
- **Simple structure**: Easy to understand
- **Real calculations**: Shows actual profit margins
- **Yen currency**: Proper Japanese formatting
- **Complete workflow**: From purchase to sale

### Template System
- **Copy and modify**: Use as template for your products
- **Proven formulas**: All calculations tested
- **Professional design**: Ready for business use
- **Scalable**: Grows with your inventory

## 🛠️ Technical Notes

### Yen Formatting
- **Excel format**: `¥#,##0` (no decimals)
- **Dashboard format**: `¥1,000` style
- **Calculations**: All math works with whole numbers
- **Locale**: Japanese number formatting

### File Compatibility
- **Excel 2016+**: Full compatibility
- **Google Sheets**: Converts seamlessly
- **Numbers (Mac)**: Basic compatibility
- **LibreOffice**: Alternative option

## 📞 Next Steps

### To Implement
1. **Test the example** with sample data
2. **Add your products** following the same structure
3. **Train your team** on the system
4. **Set up cloud sharing** for collaboration
5. **Customize as needed** for your specific store

### Support
- **Documentation**: This guide covers basics
- **Excel help**: Standard Excel formulas used
- **Dashboard**: Standard web technologies
- **Customization**: Modify data.js for changes

---

**System Version**: Single Item Example v1.0  
**Currency**: Japanese Yen (¥)  
**Example Product**: Coca Cola (350ml can)  
**Perfect for**: Learning the system, template creation, small store setup