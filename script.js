// Tailwind runtime theme utilities configuration globally
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: "#10B981",
                secondary: "#059669",
                accent: "#ECFDF5",
                warning: "#F59E0B",
                danger: "#EF4444"
            }
        }
    }
};

// Application State Store
let foodItems = JSON.parse(localStorage.getItem("foodItems")) || [];
let isLoginMode = true;
let currentUser = JSON.parse(localStorage.getItem("loggedInUser")) || null;

// Initialization Hook
document.addEventListener("DOMContentLoaded", function() {
    evaluateAuthState();
    setupEventListeners();
    
    const expiryInput = document.getElementById("expiryDate");
    if (expiryInput) {
        expiryInput.min = new Date().toISOString().split("T")[0];
    }
});

// Event Listeners Routing Table
function setupEventListeners() {
    document.getElementById("addItemForm").addEventListener("submit", addFoodItem);
    document.getElementById("authForm").addEventListener("submit", handleAuth);
    
    // Live Search, Filter & Sort Events
    document.getElementById("searchBar").addEventListener("input", renderFoodItems);
    document.getElementById("filterCategory").addEventListener("change", renderFoodItems);
    document.getElementById("sortBy").addEventListener("change", renderFoodItems);
}

// Global Custom Toast Trigger Utility
function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `flex items-center space-x-3 p-4 rounded-xl shadow-lg text-white pointer-events-auto transform translate-y-2 transition duration-300 max-w-sm border-l-4 ${
        type === "danger" ? "bg-red-500 border-red-700" :
        type === "warning" ? "bg-amber-500 border-amber-700" : "bg-emerald-500 border-emerald-700"
    }`;

    let icon = type === "danger" ? "fa-exclamation-triangle" : type === "warning" ? "fa-hourglass-half" : "fa-check-circle";
    
    toast.innerHTML = `
        <i class="fas ${icon} text-xl"></i>
        <span class="text-sm font-medium">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("opacity-0", "translate-y-0");
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// App Access & Dynamic Session Management Check
function evaluateAuthState() {
    const authNavContainer = document.getElementById("authNavContainer");
    const restrictedView = document.getElementById("dashboardRestricted");
    const unlockedView = document.getElementById("dashboardUnlocked");
    const heroBtn = document.getElementById("heroGetStarted");

    if (currentUser) {
        // Logged In layout mutations
        authNavContainer.innerHTML = `
            <div class="flex items-center space-x-4">
                <span class="text-gray-700 font-medium hidden sm:inline"><i class="fas fa-user-circle text-primary"></i> Hi, ${currentUser.name || 'User'}</span>
                <button class="border border-red-500 text-red-500 px-4 py-1.5 rounded-lg hover:bg-red-50 transition-colors text-sm font-semibold" onclick="handleLogout()">
                    Logout
                </button>
            </div>
        `;
        if(heroBtn) heroBtn.setAttribute("onclick", "navigateTo(null, 'dashboard')");
        if(heroBtn) heroBtn.textContent = "Go to Dashboard";
        
        restrictedView.classList.add("hidden");
        unlockedView.classList.remove("hidden");
        
        renderFoodItems();
        checkExpiryTriggers();
    } else {
        // Authenticated logs cleared defaults
        authNavContainer.innerHTML = `
            <button class="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition-colors font-medium" onclick="openAuthModal('login')">
                Login
            </button>
        `;
        if(heroBtn) heroBtn.setAttribute("onclick", "openAuthModal('signup')");
        if(heroBtn) heroBtn.textContent = "Get Started Free";

        restrictedView.classList.remove("hidden");
        unlockedView.classList.add("hidden");
    }
}

// User Logout Hook
function handleLogout() {
    localStorage.removeItem("loggedInUser");
    currentUser = null;
    showToast("Logged out successfully", "success");
    evaluateAuthState();
}

// Authentication Logic Engine
function handleAuth(event) {
    event.preventDefault();
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value.trim();
    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (!isLoginMode) {
        if (!name) { showToast("Full Name is required for registration", "warning"); return; }
        if (users.some(u => u.email === email)) {
            showToast("Account already exists! Please login.", "warning");
            openAuthModal("login");
            return;
        }
        users.push({ name, email, password });
        localStorage.setItem("users", JSON.stringify(users));
        showToast("Account created successfully! Please login.", "success");
        openAuthModal("login");
    } else {
        const matchedUser = users.find(u => u.email === email && u.password === password);
        if (!matchedUser) {
            showToast("Incorrect email or password!", "danger");
            return;
        }
        localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
        currentUser = matchedUser;
        showToast(`Welcome back, ${matchedUser.name}!`, "success");
        closeAuthModal();
        evaluateAuthState();
    }
}

// Active scanning logic alerting user on login initialization hooks
function checkExpiryTriggers() {
    let expiredCount = 0;
    let soonCount = 0;
    
    foodItems.forEach(item => {
        const days = Math.ceil((new Date(item.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
        if (days <= 0) expiredCount++;
        else if (days <= 3) soonCount++;
    });

    if (expiredCount > 0) showToast(`Attention: You have ${expiredCount} expired item(s) in inventory!`, "danger");
    if (soonCount > 0) showToast(`Reminder: ${soonCount} item(s) are expiring soon within 3 days.`, "warning");
}

// Math Analytics Metrics Computations Engine
function calculateAnalytics() {
    let total = foodItems.length;
    let expired = 0, soon = 0, fresh = 0;

    foodItems.forEach(item => {
        const days = Math.ceil((new Date(item.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
        if (days <= 0) expired++;
        else if (days <= 3) soon++;
        else fresh++;
    });

    document.getElementById("statTotal").textContent = total;
    document.getElementById("statExpired").textContent = expired;
    document.getElementById("statSoon").textContent = soon;
    document.getElementById("statFresh").textContent = fresh;
}

// Inventory Logic Mutation Core (Add Item)
function addFoodItem(event) {
    event.preventDefault();
    const name = document.getElementById("foodName").value;
    const category = document.getElementById("foodCategory").value;
    const expiryDate = document.getElementById("expiryDate").value;
    const quantity = document.getElementById("foodQuantity").value;

    const newItem = {
        id: Date.now(),
        name: name,
        category: category,
        expiryDate: expiryDate,
        quantity: parseInt(quantity),
        addedDate: new Date().toISOString().split("T")[0]
    };

    foodItems.push(newItem);
    localStorage.setItem("foodItems", JSON.stringify(foodItems));
    showToast(`${name} added safely to inventory!`, "success");
    renderFoodItems();
    document.getElementById("addItemForm").reset();
}

// Delete Hook
function deleteFoodItem(id) {
    if (confirm("Are you sure you want to remove this item?")) {
        const itemToDelete = foodItems.find(item => item.id === id);
        foodItems = foodItems.filter(item => item.id !== id);
        localStorage.setItem("foodItems", JSON.stringify(foodItems));
        showToast(`Removed "${itemToDelete ? itemToDelete.name : 'item'}" from dashboard.`, "info");
        renderFoodItems();
    }
}

// Core Rendering UI Thread containing Advanced Processing Pipeline (Filters, Search, Sort)
function renderFoodItems() {
    const container = document.getElementById("foodItemsList");
    if (!container || !currentUser) return;

    calculateAnalytics();
    container.innerHTML = "";

    const query = document.getElementById("searchBar").value.toLowerCase().trim();
    const categoryFilter = document.getElementById("filterCategory").value;
    const sortCriteria = document.getElementById("sortBy").value;

    // Filter pipeline pipeline 
    let processedItems = foodItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(query);
        const matchesCategory = (categoryFilter === "all") || (item.category === categoryFilter);
        return matchesSearch && matchesCategory;
    });

    // Sort processing sorting switches
    processedItems.sort((a, b) => {
        if (sortCriteria === "expirySoon") return new Date(a.expiryDate) - new Date(b.expiryDate);
        if (sortCriteria === "expiryLate") return new Date(b.expiryDate) - new Date(a.expiryDate);
        if (sortCriteria === "qtyHigh") return b.quantity - a.quantity;
        if (sortCriteria === "nameAZ") return a.name.localeCompare(b.name);
        return 0;
    });

    if (processedItems.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12 bg-white rounded-lg border border-dashed border-gray-200 text-gray-400">
                <i class="fas fa-search text-3xl mb-3"></i>
                <p class="text-sm">No items match your criteria. Try adjustments.</p>
            </div>
        `;
        return;
    }

    processedItems.forEach(item => {
        const daysUntilExpiry = Math.ceil((new Date(item.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
        let statusClass = "bg-emerald-100 text-emerald-800";
        
        if (daysUntilExpiry <= 0) statusClass = "bg-red-100 text-red-800";
        else if (daysUntilExpiry <= 3) statusClass = "bg-amber-100 text-amber-800";

        const itemElement = document.createElement("div");
        itemElement.className = "bg-white rounded-lg shadow-sm p-5 border-l-4 border-emerald-500 hover:shadow-md transition-shadow";
        itemElement.innerHTML = `
            <div class="flex justify-between items-start">
                <div class="flex-grow">
                    <div class="flex items-center flex-wrap gap-2 mb-2">
                        <h4 class="text-xl font-bold text-gray-800">${item.name}</h4>
                        <span class="px-2.5 py-0.5 text-xs font-semibold rounded-full ${statusClass}">
                            ${daysUntilExpiry <= 0 ? "Expired" : daysUntilExpiry + " days left"}
                        </span>
                    </div>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-gray-500 font-medium">
                        <p><span class="text-gray-400">Category:</span> ${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</p>
                        <p><span class="text-gray-400">Expires:</span> ${new Date(item.expiryDate).toLocaleDateString()}</p>
                        <p><span class="text-gray-400">Quantity:</span> ${item.quantity}</p>
                        <p><span class="text-gray-400">Added:</span> ${new Date(item.addedDate).toLocaleDateString()}</p>
                    </div>
                </div>
                <button onclick="deleteFoodItem(${item.id})" class="text-red-400 hover:text-red-600 transition-colors ml-4 pt-1">
                    <i class="fas fa-trash-alt text-lg"></i>
                </button>
            </div>
        `;
        container.appendChild(itemElement);
    });
}

// Feature 6: Professional Standard Client-side Cross-compatible CSV Sheet Exporter (Excel Optimized)
function exportToCSV() {
    if (foodItems.length === 0) {
        showToast("No data inventory assets found to export!", "warning");
        return;
    }

    // Excel headers setup
    let csvContent = "ID,Item Name,Category,Expiry Date,Quantity,Date Added\r\n";

    // Loop through items and build rows with proper carriage returns
    foodItems.forEach(item => {
        // ID ke aage 'GS-' (GreenScan) prefix lagaya hai taaki Excel ise scientific notation me na badle
        let cleanId = `GS-${item.id}`;
        let row = `"${cleanId}","${item.name.replace(/"/g, '""')}",${item.category},${item.expiryDate},${item.quantity},${item.addedDate}`;
        csvContent += row + "\r\n";
    });

    // Include BOM (\uFEFF) so Excel forces UTF-8 reading mode immediately
    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    
    // Create hidden download anchor link element
    const downloadLink = document.createElement("a");
    downloadLink.setAttribute("href", url);
    downloadLink.setAttribute("download", `GreenScan_Inventory_${new Date().toISOString().split('T')[0]}.csv`);
    
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    
    showToast("CSV Download initiated successfully!", "success");

}

// Navigation Utilities Matrix
function navigateTo(event, section) {
    if (event) event.preventDefault();
    const targetSection = document.getElementById(section);
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
    }
    document.getElementById("mobileMenu").classList.add("hidden");
}

function toggleMobileMenu() {
    document.getElementById("mobileMenu").classList.toggle("hidden");
}

function openAuthModal(mode) {
    const modal = document.getElementById("authModal");
    const title = document.getElementById("modalTitle");
    const button = document.getElementById("authButton");
    const toggle = document.getElementById("toggleAuth");
    const nameField = document.getElementById("nameField");

    if (mode === "signup") {
        isLoginMode = false;
        title.textContent = "Sign Up";
        button.textContent = "Sign Up";
        toggle.textContent = "Already have an account? Login";
        nameField.classList.remove("hidden");
    } else {
        isLoginMode = true;
        title.textContent = "Login";
        button.textContent = "Login";
        toggle.textContent = "Don't have an account? Sign up";
        nameField.classList.add("hidden");
    }
    modal.classList.remove("hidden");
}

function closeAuthModal() {
    document.getElementById("authModal").classList.add("hidden");
}

function toggleAuthMode() {
    isLoginMode ? openAuthModal("signup") : openAuthModal("login");
}