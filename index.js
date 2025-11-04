const loginSection = document.getElementById('login-section');
const dashboardSection = document.getElementById('dashboard-section');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const loginMessage = document.getElementById('login-message');
const displayUsername = document.getElementById('displayUsername');
const logoutBtn = document.getElementById('logoutBtn');
const budgetInput = document.getElementById('budgetInput');
const setBudgetBtn = document.getElementById('setBudgetBtn');
const totalBudgetEl = document.getElementById('totalBudget');
const totalSpentEl = document.getElementById('totalSpent');
const remainingEl = document.getElementById('remaining');
const transactionName = document.getElementById('transactionName');
const transactionAmount = document.getElementById('transactionAmount');
const addTransactionBtn = document.getElementById('addTransactionBtn');
const transactionsList = document.getElementById('transactionsList');
const clearTransactionsBtn = document.getElementById('clearTransactionsBtn');
const goalName = document.getElementById('goalName');
const goalAmount = document.getElementById('goalAmount');
const setGoalBtn = document.getElementById('setGoalBtn');
const goalDisplay = document.getElementById('goalDisplay');
const goalTitle = document.getElementById('goalTitle');
const progressFill = document.getElementById('progressFill');
const goalProgress = document.getElementById('goalProgress');
const contributionAmount = document.getElementById('contributionAmount');
const addContributionBtn = document.getElementById('addContributionBtn');
const calc1 = document.getElementById('calc1');
const calc2 = document.getElementById('calc2');
const calcOperation = document.getElementById('calcOperation');
const calculateBtn = document.getElementById('calculateBtn');
const calcResult = document.getElementById('calcResult');
const financialTip = document.getElementById('financialTip');
const generateTipBtn = document.getElementById('generateTipBtn');

const demoAccounts = [
    { username: 'Admin', password: '12345' },
    { username: 'Damilola', password: 'password' }
];

let currentUser = '';
let totalBudget = 0;
let transactions = [];
let savingsGoal = { name: '', target: 0, current: 0 };

const financialTips = [
    "💰 Pay yourself first! Save at least 20% of your income before spending out of it.",
    "📊 Track every expense. Small purchases add up to big numbers over time.",
    "🎯 Set SMART financial goals: Specific, Measurable, Achievable, Relevant, Time-bound.",
    "💳 Avoid credit card debt. If you can't buy it twice, then you can't afford it once.",
    "🏦 Build an emergency fund of 3-6 months of expenses before investing.",
    "📈 Start investing early. Compound interest is the 8th wonder of the world!",
    "🍽️ Cook at home more often. Restaurant meals cost 3-5x more than homemade.",
    "💡 Automate your savings. Set up automatic transfers to your savings account.",
    "🛍️ Wait 24 hours before making impulse purchases over $50.",
    "📚 Invest in yourself. Education and skills are the best ROI you can gift yourself."
];

function initializeApp() {
    loginSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
}

initializeApp();

loginBtn.onclick = function() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    
    const matchedAccount = demoAccounts.find(account => 
        account.username === username && account.password === password
    );

    if (matchedAccount) {
        currentUser = username;
        loginSection.classList.add('hidden');
        dashboardSection.classList.remove('hidden');
        displayUsername.textContent = username;
        loginMessage.textContent = '';
        usernameInput.value = '';
        passwordInput.value = '';
    } else if (username === '' || password === '') {
        loginMessage.textContent = 'Please enter your credentials';
        loginMessage.style.color = '#ff4757';
    } else {
        loginMessage.textContent = 'Incorrect username or password, try again';
        loginMessage.style.color = '#ff4757';
    }
}

logoutBtn.onclick = function() {
    loginSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
    currentUser = '';
    resetDashboard();
}

function resetDashboard() {
    totalBudget = 0;
    transactions = [];
    savingsGoal = { name: '', target: 0, current: 0 };
    updateBudgetDisplay();
    updateTransactionsList();
    goalDisplay.classList.add('hidden');
    budgetInput.value = '';
    transactionName.value = '';
    transactionAmount.value = '';
    calcResult.textContent = '';
}

setBudgetBtn.onclick = function() {
    const budget = Number(budgetInput.value);
    
    if (budget > 0) {
        totalBudget = budget;
        updateBudgetDisplay();
        budgetInput.value = '';
    } else {
        alert('Please enter a valid budget amount');
    }
}

function updateBudgetDisplay() {
    const totalSpent = calculateTotalSpent();
    const remaining = totalBudget - totalSpent;
    
    totalBudgetEl.textContent = `$${totalBudget.toFixed(2)}`;
    totalSpentEl.textContent = `$${totalSpent.toFixed(2)}`;
    remainingEl.textContent = `$${remaining.toFixed(2)}`;
    
    if (remaining < 0) {
        remainingEl.style.color = '#ff4757';
    } else {
        remainingEl.style.color = '#2ed573';
    }
}

function calculateTotalSpent() {
    return transactions
        .filter(t => t.type === 'expense')
        .reduce((total, t) => total + t.amount, 0);
}

addTransactionBtn.onclick = function() {
    const name = transactionName.value.trim();
    const amount = Number(transactionAmount.value);
    const type = document.querySelector('input[name="transactionType"]:checked').value;
    
    if (name && amount > 0) {
        const transaction = {
            id: Date.now(),
            name: name,
            amount: amount,
            type: type,
            date: new Date().toLocaleDateString()
        };
        
        transactions.push(transaction);
        updateTransactionsList();
        updateBudgetDisplay();
        
        transactionName.value = '';
        transactionAmount.value = '';
    } else {
        alert('Please enter valid transaction details');
    }
}

function updateTransactionsList() {
    if (transactions.length === 0) {
        transactionsList.innerHTML = '<p class="empty-state">No transactions yet. Add your first one!</p>';
        return;
    }
    
    let html = '';
    transactions.forEach(transaction => {
        const sign = transaction.type === 'income' ? '+' : '-';
        html += `
            <div class="transaction-item">
                <div class="transaction-info">
                    <span class="transaction-name">${transaction.name}</span>
                    <span class="transaction-date">${transaction.date}</span>
                </div>
                <div style="display: flex; align-items: center;">
                    <span class="transaction-amount ${transaction.type}">
                        ${sign}$${transaction.amount.toFixed(2)}
                    </span>
                    <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">Delete</button>
                </div>
            </div>
        `;
    });
    
    transactionsList.innerHTML = html;
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateTransactionsList();
    updateBudgetDisplay();
}

clearTransactionsBtn.onclick = function() {
    if (confirm('Are you sure you want to clear all transactions?')) {
        transactions = [];
        updateTransactionsList();
        updateBudgetDisplay();
    }
}

setGoalBtn.onclick = function() {
    const name = goalName.value.trim();
    const target = Number(goalAmount.value);
    
    if (name && target > 0) {
        savingsGoal = { name: name, target: target, current: 0 };
        updateGoalDisplay();
        goalDisplay.classList.remove('hidden');
        goalName.value = '';
        goalAmount.value = '';
    } else {
        alert('Please enter valid goal details');
    }
}

addContributionBtn.onclick = function() {
    const amount = Number(contributionAmount.value);
    
    if (amount > 0) {
        savingsGoal.current += amount;
        if (savingsGoal.current > savingsGoal.target) {
            savingsGoal.current = savingsGoal.target;
        }
        updateGoalDisplay();
        contributionAmount.value = '';
        
        if (savingsGoal.current === savingsGoal.target) {
            alert('🎉 Congratulations! You\'ve reached your savings goal!');
        }
    } else {
        alert('Please enter a valid contribution amount');
    }
}

function updateGoalDisplay() {
    goalTitle.textContent = `Goal: ${savingsGoal.name}`;
    const percentage = Math.min((savingsGoal.current / savingsGoal.target) * 100, 100);
    progressFill.style.width = `${percentage}%`;
    goalProgress.textContent = `$${savingsGoal.current.toFixed(2)} / $${savingsGoal.target.toFixed(2)} (${percentage.toFixed(1)}%)`;
}

calculateBtn.onclick = function() {
    const num1 = Number(calc1.value);
    const num2 = Number(calc2.value);
    const operation = calcOperation.value;
    let result;
    
    if (isNaN(num1) || isNaN(num2)) {
        calcResult.textContent = 'Please enter valid numbers';
        return;
    }
    
    switch(operation) {
        case 'add':
            result = num1 + num2;
            break;
        case 'subtract':
            result = num1 - num2;
            break;
        case 'multiply':
            result = num1 * num2;
            break;
        case 'divide':
            if (num2 === 0) {
                calcResult.textContent = 'Cannot divide by zero';
                return;
            }
            result = num1 / num2;
            break;
    }
    
    calcResult.textContent = `Result: $${result.toFixed(2)}`;
}

generateTipBtn.onclick = function() {
    const randomIndex = Math.floor(Math.random() * financialTips.length);
    financialTip.textContent = financialTips[randomIndex];
}

window.onload = function() {
    const randomIndex = Math.floor(Math.random() * financialTips.length);
    financialTip.textContent = financialTips[randomIndex];
}

