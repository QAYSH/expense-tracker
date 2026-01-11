// PennyPincher Pro - Expense Tracker
// Main Application Script

class ExpenseTracker {
    constructor() {
        this.transactions = this.loadTransactions();
        this.chart = null;
        this.init();
    }
    
    init() {
        // DOM Elements
        this.transactionForm = document.getElementById('transaction-form');
        this.transactionsContainer = document.getElementById('transactions-container');
        this.noTransactionsRow = document.getElementById('no-transactions');
        this.totalIncomeEl = document.getElementById('total-income');
        this.totalExpensesEl = document.getElementById('total-expenses');
        this.currentBalanceEl = document.getElementById('current-balance');
        this.balanceBar = document.getElementById('balance-bar');
        this.balanceStatus = document.getElementById('balance-status');
        this.monthlyIncomeEl = document.getElementById('monthly-income');
        this.monthlyExpensesEl = document.getElementById('monthly-expenses');
        this.monthlyBalanceEl = document.getElementById('monthly-balance');
        this.transactionCountEl = document.getElementById('transaction-count');
        
        // Filter Elements
        this.filterType = document.getElementById('filter-type');
        this.filterCategory = document.getElementById('filter-category');
        this.filterStart = document.getElementById('filter-start');
        this.filterEnd = document.getElementById('filter-end');
        
        // Event Listeners
        this.setupEventListeners();
        
        // Initialize
        this.updateAll();
        this.initializeChart();
    }
    
    setupEventListeners() {
        // Form Submission
        this.transactionForm.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Clear Form
        document.getElementById('clear-form').addEventListener('click', () => this.clearForm());
        
        // Filter Events
        this.filterType.addEventListener('change', () => this.updateAll());
        this.filterCategory.addEventListener('change', () => this.updateAll());
        this.filterStart.addEventListener('change', () => this.updateAll());
        this.filterEnd.addEventListener('change', () => this.updateAll());
        
        // Clear Filters
        document.getElementById('clear-filters').addEventListener('click', () => this.clearFilters());
        
        // Export CSV
        document.getElementById('export-csv').addEventListener('click', () => this.exportCSV());
        
        // Delete All Transactions
        document.getElementById('delete-all').addEventListener('click', () => this.deleteAllTransactions());
        
        // Transaction Type Selection
        document.querySelectorAll('input[name="type"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                document.querySelectorAll('.transaction-type-card .check').forEach(check => {
                    check.classList.add('hidden');
                });
                if (e.target.checked) {
                    e.target.parentElement.querySelector('.check').classList.remove('hidden');
                }
            });
        });
    }
    
    handleSubmit(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this.transactionForm);
        const transaction = {
            id: Date.now(), // Simple unique ID
            type: formData.get('type'),
            amount: parseFloat(formData.get('amount')),
            category: formData.get('category'),
            date: formData.get('date'),
            description: formData.get('description') || '',
            timestamp: new Date().toISOString()
        };
        
        // Validate
        if (!this.validateTransaction(transaction)) {
            return;
        }
        
        // Add transaction
        this.transactions.push(transaction);
        this.saveTransactions();
        this.updateAll();
        this.clearForm();
        
        // Show success feedback
        this.showMessage('Transaction added successfully!', 'success');
    }
    
    validateTransaction(transaction) {
        const errorDiv = document.getElementById('form-error');
        const errorMsg = document.getElementById('error-message');
        
        // Reset error
        errorDiv.classList.add('hidden');
        
        // Check amount
        if (!transaction.amount || transaction.amount <= 0) {
            errorMsg.textContent = 'Please enter a valid amount greater than 0';
            errorDiv.classList.remove('hidden');
            return false;
        }
        
        // Check date
        if (!transaction.date) {
            errorMsg.textContent = 'Please select a date';
            errorDiv.classList.remove('hidden');
            return false;
        }
        
        return true;
    }
    
    clearForm() {
        this.transactionForm.reset();
        document.getElementById('date').value = new Date().toISOString().split('T')[0];
        document.querySelector('input[name="type"][value="income"]').checked = true;
        document.querySelectorAll('.transaction-type-card .check').forEach((check, index) => {
            check.classList.toggle('hidden', index !== 0);
        });
        document.getElementById('form-error').classList.add('hidden');
    }
    
    clearFilters() {
        this.filterType.value = 'all';
        this.filterCategory.value = 'all';
        
        // Set start date to beginning of month
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        this.filterStart.value = startOfMonth.toISOString().split('T')[0];
        
        // Set end date to today
        this.filterEnd.value = new Date().toISOString().split('T')[0];
        
        this.updateAll();
    }
    
    updateAll() {
        const filteredTransactions = this.getFilteredTransactions();
        this.renderTransactions(filteredTransactions);
        this.updateDashboard(filteredTransactions);
        this.updateChart(filteredTransactions);
        this.updateTransactionCount(filteredTransactions);
    }
    
    getFilteredTransactions() {
        let filtered = [...this.transactions];
        
        // Filter by type
        if (this.filterType.value !== 'all') {
            filtered = filtered.filter(t => t.type === this.filterType.value);
        }
        
        // Filter by category
        if (this.filterCategory.value !== 'all') {
            filtered = filtered.filter(t => t.category === this.filterCategory.value);
        }
        
        // Filter by date range
        if (this.filterStart.value && this.filterEnd.value) {
            const startDate = new Date(this.filterStart.value);
            const endDate = new Date(this.filterEnd.value);
            
            filtered = filtered.filter(t => {
                const transactionDate = new Date(t.date);
                return transactionDate >= startDate && transactionDate <= endDate;
            });
        }
        
        // Sort by date (newest first)
        return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    
    renderTransactions(transactions) {
        // Clear current transactions
        this.transactionsContainer.innerHTML = '';
        
        // Show/hide no transactions message
        if (transactions.length === 0) {
            this.transactionsContainer.appendChild(this.noTransactionsRow);
            this.noTransactionsRow.classList.remove('hidden');
            return;
        }
        
        this.noTransactionsRow.classList.add('hidden');
        
        // Add each transaction
        transactions.forEach(transaction => {
            const row = this.createTransactionRow(transaction);
            this.transactionsContainer.appendChild(row);
        });
    }
    
    createTransactionRow(transaction) {
        const row = document.createElement('tr');
        row.className = 'transaction-item fade-in border-b';
        
        // Type
        const typeCell = document.createElement('td');
        typeCell.className = 'py-4 px-4';
        typeCell.innerHTML = transaction.type === 'income' 
            ? '<span class="income-badge"><i data-feather="plus" class="w-3 h-3 mr-1"></i>Income</span>'
            : '<span class="expense-badge"><i data-feather="minus" class="w-3 h-3 mr-1"></i>Expense</span>';
        
        // Amount
        const amountCell = document.createElement('td');
        amountCell.className = 'py-4 px-4 font-semibold';
        amountCell.textContent = transaction.type === 'income' 
            ? `+$${transaction.amount.toFixed(2)}`
            : `-$${transaction.amount.toFixed(2)}`;
        amountCell.classList.add(transaction.type === 'income' ? 'text-green-600' : 'text-red-600');
        
        // Category
        const categoryCell = document.createElement('td');
        categoryCell.className = 'py-4 px-4';
        const categoryNames = {
            food: 'Food & Dining',
            transport: 'Transport',
            rent: 'Rent & Mortgage',
            utilities: 'Utilities',
            shopping: 'Shopping',
            entertainment: 'Entertainment',
            health: 'Health',
            education: 'Education',
            other: 'Other'
        };
        categoryCell.innerHTML = `<span class="category-badge category-${transaction.category}">${categoryNames[transaction.category]}</span>`;
        
        // Date
        const dateCell = document.createElement('td');
        dateCell.className = 'py-4 px-4 text-gray-600';
        dateCell.textContent = new Date(transaction.date).toLocaleDateString();
        
        // Description
        const descCell = document.createElement('td');
        descCell.className = 'py-4 px-4 text-gray-600 max-w-xs truncate';
        descCell.title = transaction.description;
        descCell.textContent = transaction.description || '—';
        
        // Actions
        const actionsCell = document.createElement('td');
        actionsCell.className = 'py-4 px-4';
        actionsCell.innerHTML = `
            <button class="delete-btn p-2 text-red-600 hover:bg-red-100 rounded-lg transition" 
                    data-id="${transaction.id}" 
                    title="Delete transaction">
                <i data-feather="trash-2" class="w-4 h-4"></i>
            </button>
        `;
        
        row.appendChild(typeCell);
        row.appendChild(amountCell);
        row.appendChild(categoryCell);
        row.appendChild(dateCell);
        row.appendChild(descCell);
        row.appendChild(actionsCell);
        
        // Add delete event listener
        row.querySelector('.delete-btn').addEventListener('click', () => {
            this.deleteTransaction(transaction.id);
        });
        
        return row;
    }
    
    updateDashboard(transactions) {
        // Calculate totals
        const income = transactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);
        
        const expenses = transactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);
        
        const balance = income - expenses;
        
        // Update UI
        this.totalIncomeEl.textContent = `$${income.toFixed(2)}`;
        this.totalExpensesEl.textContent = `$${expenses.toFixed(2)}`;
        this.currentBalanceEl.textContent = `$${balance.toFixed(2)}`;
        
        // Update balance bar and status
        const maxValue = Math.max(Math.abs(income), Math.abs(expenses), Math.abs(balance)) || 1;
        const balancePercent = Math.min(Math.abs(balance) / maxValue * 100, 100);
        
        this.balanceBar.style.width = `${balancePercent}%`;
        
        if (balance >= 0) {
            this.balanceBar.className = 'bg-green-500 h-2.5 rounded-full';
            this.balanceStatus.textContent = 'Positive Balance';
            this.currentBalanceEl.classList.remove('text-red-600');
            this.currentBalanceEl.classList.add('text-green-600');
        } else {
            this.balanceBar.className = 'bg-red-500 h-2.5 rounded-full';
            this.balanceStatus.textContent = 'Negative Balance';
            this.currentBalanceEl.classList.remove('text-green-600');
            this.currentBalanceEl.classList.add('text-red-600');
        }
        
        // Update monthly summary
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        const monthlyIncome = this.transactions
            .filter(t => t.type === 'income' && 
                   new Date(t.date).getMonth() === currentMonth &&
                   new Date(t.date).getFullYear() === currentYear)
            .reduce((sum, t) => sum + t.amount, 0);
        
        const monthlyExpenses = this.transactions
            .filter(t => t.type === 'expense' && 
                   new Date(t.date).getMonth() === currentMonth &&
                   new Date(t.date).getFullYear() === currentYear)
            .reduce((sum, t) => sum + t.amount, 0);
        
        const monthlyBalance = monthlyIncome - monthlyExpenses;
        
        this.monthlyIncomeEl.textContent = `$${monthlyIncome.toFixed(2)}`;
        this.monthlyExpensesEl.textContent = `$${monthlyExpenses.toFixed(2)}`;
        this.monthlyBalanceEl.textContent = `$${monthlyBalance.toFixed(2)}`;
    }
    
    updateTransactionCount(transactions) {
        this.transactionCountEl.textContent = transactions.length;
    }
    
    initializeChart() {
        const ctx = document.getElementById('expense-chart').getContext('2d');
        this.chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: [],
                datasets: [{
                    data: [],
                    backgroundColor: [
                        '#fbbf24', // Yellow - Food
                        '#60a5fa', // Blue - Transport
                        '#a78bfa', // Purple - Rent
                        '#818cf8', // Indigo - Utilities
                        '#f472b6', // Pink - Shopping
                        '#fb923c', // Orange - Entertainment
                        '#2dd4bf', // Teal - Health
                        '#22d3ee', // Cyan - Education
                        '#9ca3af'  // Gray - Other
                    ],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                        }
                    }
                }
            }
        });
    }
    
    updateChart(transactions) {
        // Get expense transactions only
        const expenses = transactions.filter(t => t.type === 'expense');
        
        // Group by category
        const categories = {
            food: 0,
            transport: 0,
            rent: 0,
            utilities: 0,
            shopping: 0,
            entertainment: 0,
            health: 0,
            education: 0,
            other: 0
        };
        
        expenses.forEach(t => {
            categories[t.category] += t.amount;
        });
        
        // Update chart
        this.chart.data.labels = [];
        this.chart.data.datasets[0].data = [];
        
        for (const [category, amount] of Object.entries(categories)) {
            if (amount > 0) {
                const categoryNames = {
                    food: 'Food',
                    transport: 'Transport',
                    rent: 'Rent',
                    utilities: 'Utilities',
                    shopping: 'Shopping',
                    entertainment: 'Entertainment',
                    health: 'Health',
                    education: 'Education',
                    other: 'Other'
                };
                
                this.chart.data.labels.push(categoryNames[category]);
                this.chart.data.datasets[0].data.push(amount);
            }
        }
        
        this.chart.update();
    }
    
    deleteTransaction(id) {
        if (confirm('Are you sure you want to delete this transaction?')) {
            this.transactions = this.transactions.filter(t => t.id !== id);
            this.saveTransactions();
            this.updateAll();
            this.showMessage('Transaction deleted successfully!', 'success');
        }
    }
    
    deleteAllTransactions() {
        if (this.transactions.length === 0) {
            this.showMessage('No transactions to delete!', 'error');
            return;
        }
        
        if (confirm('Are you sure you want to delete ALL transactions? This action cannot be undone.')) {
            this.transactions = [];
            this.saveTransactions();
            this.updateAll();
            this.showMessage('All transactions deleted successfully!', 'success');
        }
    }
    
    exportCSV() {
        if (this.transactions.length === 0) {
            this.showMessage('No transactions to export!', 'error');
            return;
        }
        
        // Prepare CSV content
        const headers = ['Type', 'Amount', 'Category', 'Date', 'Description'];
        const csvContent = [
            headers.join(','),
            ...this.transactions.map(t => [
                t.type,
                t.amount,
                t.category,
                t.date,
                `"${t.description.replace(/"/g, '""')}"`
            ].join(','))
        ].join('\n');
        
        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `expense-tracker-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        this.showMessage('CSV exported successfully!', 'success');
    }
    
    showMessage(message, type = 'info') {
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 fade-in ${
            type === 'success' 
                ? 'bg-green-50 border border-green-200 text-green-700'
                : 'bg-red-50 border border-red-200 text-red-700'
        }`;
        messageEl.innerHTML = `
            <div class="flex items-center">
                <i data-feather="${type === 'success' ? 'check-circle' : 'alert-circle'}" class="mr-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(messageEl);
        feather.replace();
        
        // Remove message after 3 seconds
        setTimeout(() => {
            messageEl.classList.add('opacity-0', 'transition-opacity', 'duration-300');
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.parentNode.removeChild(messageEl);
                }
            }, 300);
        }, 3000);
    }
    
    saveTransactions() {
        localStorage.setItem('pennypincher-transactions', JSON.stringify(this.transactions));
    }
    
    loadTransactions() {
        const data = localStorage.getItem('pennypincher-transactions');
        return data ? JSON.parse(data) : [];
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.expenseTracker = new ExpenseTracker();
    
    // Update Feather Icons whenever new ones are added
    const observer = new MutationObserver(() => {
        feather.replace();
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
});