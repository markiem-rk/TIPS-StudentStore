import pandas as pd
import openpyxl
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Border, Side, Alignment
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.chart import BarChart, PieChart, Reference
from openpyxl.utils.dataframe import dataframe_to_rows
from datetime import datetime, timedelta
import numpy as np

def create_student_store_inventory():
    # Load the inventory data
    df = pd.read_csv('inventory_data.csv')
    
    # Create workbook
    wb = Workbook()
    
    # Remove default sheet
    wb.remove(wb.active)
    
    # Create worksheets
    ws_inventory = wb.create_sheet("Inventory Master")
    ws_transactions = wb.create_sheet("Transactions")
    ws_dashboard = wb.create_sheet("Dashboard")
    ws_reports = wb.create_sheet("Reports")
    ws_settings = wb.create_sheet("Settings")
    
    # Define colors for sage mist theme
    header_fill = PatternFill(start_color="5C5A5E", end_color="5C5A5E", fill_type="solid")
    low_stock_fill = PatternFill(start_color="FFE6E6", end_color="FFE6E6", fill_type="solid")
    profit_fill = PatternFill(start_color="E6F7E6", end_color="E6F7E6", fill_type="solid")
    
    header_font = Font(color="FFFFFF", bold=True, name="Kanit", size=11)
    body_font = Font(color="7C705B", name="Open Sans", size=10)
    
    thin_border = Border(
        left=Side(style='thin', color='FFFFFF'),
        right=Side(style='thin', color='FFFFFF'),
        top=Side(style='thin', color='FFFFFF'),
        bottom=Side(style='thin', color='FFFFFF')
    )
    
    # === INVENTORY MASTER SHEET ===
    # Add headers
    headers = ['Product ID', 'Product Name', 'Category', 'Barcode', 'Supplier', 
               'Cost Price', 'Selling Price', 'Current Stock', 'Min Stock', 'Max Stock',
               'Location', 'Last Restocked', 'Expiry Date', 'Profit Margin', 'Stock Status', 'Total Value']
    
    for col, header in enumerate(headers, 1):
        cell = ws_inventory.cell(row=1, column=col, value=header)
        cell.font = header_font
        cell.fill = header_fill
        cell.border = thin_border
        cell.alignment = Alignment(horizontal='center', vertical='center')
    
    # Add data
    for row_idx, (_, row) in enumerate(df.iterrows(), 2):
        ws_inventory.cell(row=row_idx, column=1, value=row['Product_ID'])
        ws_inventory.cell(row=row_idx, column=2, value=row['Product_Name'])
        ws_inventory.cell(row=row_idx, column=3, value=row['Category'])
        ws_inventory.cell(row=row_idx, column=4, value=row['Barcode'])
        ws_inventory.cell(row=row_idx, column=5, value=row['Supplier'])
        ws_inventory.cell(row=row_idx, column=6, value=row['Cost_Price'])
        ws_inventory.cell(row=row_idx, column=7, value=row['Selling_Price'])
        ws_inventory.cell(row=row_idx, column=8, value=row['Current_Stock'])
        ws_inventory.cell(row=row_idx, column=9, value=row['Min_Stock'])
        ws_inventory.cell(row=row_idx, column=10, value=row['Max_Stock'])
        ws_inventory.cell(row=row_idx, column=11, value=row['Location'])
        ws_inventory.cell(row=row_idx, column=12, value=row['Last_Restocked'])
        ws_inventory.cell(row=row_idx, column=13, value=row['Expiry_Date'] if pd.notna(row['Expiry_Date']) else '')
        
        # Profit Margin formula
        ws_inventory.cell(row=row_idx, column=14, value=f"=ROUND((G{row_idx}-F{row_idx})/G{row_idx}*100,2)")
        
        # Stock Status formula
        ws_inventory.cell(row=row_idx, column=15, value=f'=IF(H{row_idx}<=I{row_idx},"LOW STOCK",IF(H{row_idx}>=J{row_idx},"OVERSTOCK","NORMAL"))')
        
        # Total Value formula
        ws_inventory.cell(row=row_idx, column=16, value=f"=H{row_idx}*F{row_idx}")
    
    # Apply formatting to data rows
    for row in range(2, len(df) + 2):
        for col in range(1, 17):
            cell = ws_inventory.cell(row=row, column=col)
            cell.font = body_font
            cell.border = thin_border
            if col in [6, 7, 16]:  # Price columns
                cell.number_format = '¥#,##0'
            elif col == 14:  # Profit margin
                cell.number_format = '0.00"%"'
    
    # Add conditional formatting for low stock
    low_stock_rule = FormulaRule(formula=['$O2="LOW STOCK"'], fill=low_stock_fill)
    ws_inventory.conditional_formatting.add(f'A2:P{len(df)+1}', low_stock_rule)
    
    # Auto-adjust column widths
    for column in ws_inventory.columns:
        max_length = 0
        column_letter = column[0].column_letter
        for cell in column:
            try:
                if len(str(cell.value)) > max_length:
                    max_length = len(str(cell.value))
            except:
                pass
        adjusted_width = min(max_length + 2, 20)
        ws_inventory.column_dimensions[column_letter].width = adjusted_width
    
    # === TRANSACTIONS SHEET ===
    transaction_headers = ['Date', 'Product ID', 'Product Name', 'Transaction Type', 
                          'Quantity', 'Unit Price', 'Total Amount', 'Notes']
    
    for col, header in enumerate(transaction_headers, 1):
        cell = ws_transactions.cell(row=1, column=col, value=header)
        cell.font = header_font
        cell.fill = header_fill
        cell.border = thin_border
        cell.alignment = Alignment(horizontal='center', vertical='center')
    
    # Add sample transactions
    sample_transactions = [
        [datetime.now().strftime('%Y-%m-%d'), 'F001', 'Coca Cola (350ml can)', 'SALE', 3, 200, 600, 'Lunch break'],
        [(datetime.now() - timedelta(days=1)).strftime('%Y-%m-%d'), 'F001', 'Coca Cola (350ml can)', 'SALE', 2, 200, 400, 'After school'],
        [(datetime.now() - timedelta(days=2)).strftime('%Y-%m-%d'), 'F001', 'Coca Cola (350ml can)', 'RESTOCK', 20, 120, 2400, 'Weekly restock'],
    ]
    
    for row_idx, transaction in enumerate(sample_transactions, 2):
        for col_idx, value in enumerate(transaction, 1):
            cell = ws_transactions.cell(row=row_idx, column=col_idx, value=value)
            cell.font = body_font
            cell.border = thin_border
            if col_idx in [6, 7]:  # Price columns
                cell.number_format = '¥#,##0'
    
    # Auto-adjust column widths for transactions
    for column in ws_transactions.columns:
        max_length = 0
        column_letter = column[0].column_letter
        for cell in column:
            try:
                if len(str(cell.value)) > max_length:
                    max_length = len(str(cell.value))
            except:
                pass
        adjusted_width = min(max_length + 2, 25)
        ws_transactions.column_dimensions[column_letter].width = adjusted_width
    
    # === DASHBOARD SHEET ===
    # Title
    ws_dashboard.cell(row=1, column=1, value="Student Store Inventory Dashboard")
    title_cell = ws_dashboard.cell(row=1, column=1)
    title_cell.font = Font(color="5C5A5E", bold=True, name="Kanit", size=16)
    ws_dashboard.merge_cells('A1:F1')
    
    # Key Metrics
    metrics_start_row = 3
    metrics = [
        ("Total Products", f"=COUNTA('Inventory Master'!A2:A{len(df)+1})"),
        ("Total Inventory Value", f"=SUM('Inventory Master'!P2:P{len(df)+1})"),
        ("Low Stock Items", f"=COUNTIF('Inventory Master'!O2:O{len(df)+1},\"LOW STOCK\")"),
        ("Average Profit Margin", f"=AVERAGE('Inventory Master'!N2:N{len(df)+1})")
    ]
    
    for i, (metric_name, formula) in enumerate(metrics):
        row = metrics_start_row + i * 2
        
        # Metric name
        name_cell = ws_dashboard.cell(row=row, column=1, value=metric_name)
        name_cell.font = Font(color="7C705B", name="Open Sans", size=11, bold=True)
        
        # Metric value
        value_cell = ws_dashboard.cell(row=row, column=2, value=formula)
        value_cell.font = Font(color="5C5A5E", name="Kanit", size=14, bold=True)
        
        if "Value" in metric_name or "Margin" in metric_name:
            if "Value" in metric_name:
                value_cell.number_format = '¥#,##0'
            else:
                value_cell.number_format = '0.00"%"'
    
    # Low Stock Alert Section
    alert_start_row = 12
    ws_dashboard.cell(row=alert_start_row, column=1, value="⚠️ LOW STOCK ALERTS")
    alert_title = ws_dashboard.cell(row=alert_start_row, column=1)
    alert_title.font = Font(color="CC0000", name="Kanit", size=12, bold=True)
    
    # Low stock items (using formulas to pull from main sheet)
    low_stock_headers = ['Product ID', 'Product Name', 'Current Stock', 'Min Stock']
    for col, header in enumerate(low_stock_headers, 1):
        cell = ws_dashboard.cell(row=alert_start_row + 1, column=col, value=header)
        cell.font = header_font
        cell.fill = low_stock_fill
        cell.border = thin_border
    
    # Add a note about using filters
    note_row = alert_start_row + 3
    ws_dashboard.cell(row=note_row, column=1, value="Note: Use AutoFilter on Inventory Master sheet to view low stock items")
    note_cell = ws_dashboard.cell(row=note_row, column=1)
    note_cell.font = Font(color="7C705B", name="Open Sans", size=9, italic=True)
    
    # === REPORTS SHEET ===
    ws_reports.cell(row=1, column=1, value="Inventory Reports")
    report_title = ws_reports.cell(row=1, column=1)
    report_title.font = Font(color="5C5A5E", bold=True, name="Kanit", size=14)
    
    # Category Summary
    ws_reports.cell(row=3, column=1, value="Inventory by Category")
    cat_title = ws_reports.cell(row=3, column=1)
    cat_title.font = Font(color="5C5A5E", bold=True, name="Open Sans", size=12)
    
    # Create category summary
    categories = df['Category'].unique()
    cat_headers = ['Category', 'Total Items', 'Total Value', 'Avg Profit Margin']
    
    for col, header in enumerate(cat_headers, 1):
        cell = ws_reports.cell(row=4, column=col, value=header)
        cell.font = header_font
        cell.fill = header_fill
        cell.border = thin_border
    
    for i, category in enumerate(categories, 5):
        ws_reports.cell(row=i, column=1, value=category)
        ws_reports.cell(row=i, column=2, value=f'=COUNTIF(\'Inventory Master\'!C2:C{len(df)+1},"{category}")')
        ws_reports.cell(row=i, column=3, value=f'=SUMIF(\'Inventory Master\'!C2:C{len(df)+1},"{category}",\'Inventory Master\'!P2:P{len(df)+1})')
        ws_reports.cell(row=i, column=4, value=f'=AVERAGEIF(\'Inventory Master\'!C2:C{len(df)+1},"{category}",\'Inventory Master\'!N2:N{len(df)+1})')
        
        for col in range(1, 5):
            cell = ws_reports.cell(row=i, column=col)
            cell.font = body_font
            cell.border = thin_border
            if col == 3:
                cell.number_format = '¥#,##0'
            elif col == 4:
                cell.number_format = '0.00"%"'
    
    # === SETTINGS SHEET ===
    ws_settings.cell(row=1, column=1, value="Inventory Management Settings")
    settings_title = ws_settings.cell(row=1, column=1)
    settings_title.font = Font(color="5C5A5E", bold=True, name="Kanit", size=14)
    
    # Settings table
    settings_data = [
        ['Setting', 'Value', 'Description'],
        ['Low Stock Threshold', '10', 'Default minimum stock level for new products'],
        ['High Stock Threshold', '100', 'Default maximum stock level for new products'],
        ['Default Profit Margin', '50%', 'Target profit margin for pricing'],
        ['Reorder Point Days', '7', 'Days of stock to maintain before reordering'],
        ['Store Name', 'Student Store', 'Name of your store'],
        ['Store Location', 'Main Campus', 'Physical location'],
        ['Manager', 'Store Manager', 'Person responsible for inventory']
    ]
    
    for row_idx, row_data in enumerate(settings_data, 3):
        for col_idx, value in enumerate(row_data, 1):
            cell = ws_settings.cell(row=row_idx, column=col_idx, value=value)
            if row_idx == 3:  # Header row
                cell.font = header_font
                cell.fill = header_fill
            else:
                cell.font = body_font
            cell.border = thin_border
    
    # Auto-adjust column widths for all sheets
    for ws in [ws_dashboard, ws_reports, ws_settings]:
        for col_num in range(1, ws.max_column + 1):
            max_length = 0
            column_letter = openpyxl.utils.get_column_letter(col_num)
            for row_num in range(1, ws.max_row + 1):
                cell = ws.cell(row=row_num, column=col_num)
                try:
                    if cell.value and len(str(cell.value)) > max_length:
                        max_length = len(str(cell.value))
                except:
                    pass
            adjusted_width = min(max_length + 2, 30)
            ws.column_dimensions[column_letter].width = adjusted_width
    
    # Add AutoFilter to Inventory Master
    ws_inventory.auto_filter.ref = f"A1:P{len(df)+1}"
    
    # Save the workbook
    wb.save('Student_Store_Inventory.xlsx')
    print("Excel file created successfully!")

if __name__ == "__main__":
    create_student_store_inventory()