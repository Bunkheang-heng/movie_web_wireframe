// LocalStorage Management for DramaWeb

// Storage Keys
const STORAGE_KEYS = {
    USERS: 'dramaweb_users',
    CURRENT_USER: 'dramaweb_current_user',
    FAVORITES: 'dramaweb_favorites',
    WATCHLIST: 'dramaweb_watchlist',
    PURCHASES: 'dramaweb_purchases',
    WATCH_HISTORY: 'dramaweb_watch_history',
    PAYMENT_METHODS: 'dramaweb_payment_methods'
};

// Initialize storage if needed
function initStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.FAVORITES)) {
        localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify({}));
    }
    if (!localStorage.getItem(STORAGE_KEYS.WATCHLIST)) {
        localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify({}));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PURCHASES)) {
        localStorage.setItem(STORAGE_KEYS.PURCHASES, JSON.stringify({}));
    }
    if (!localStorage.getItem(STORAGE_KEYS.WATCH_HISTORY)) {
        localStorage.setItem(STORAGE_KEYS.WATCH_HISTORY, JSON.stringify({}));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PAYMENT_METHODS)) {
        localStorage.setItem(STORAGE_KEYS.PAYMENT_METHODS, JSON.stringify({}));
    }
}

// User Management
const UserStorage = {
    // Register a new user
    register: function(email, password, name) {
        const users = this.getAllUsers();
        
        // Check if user already exists
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already registered' };
        }
        
        const newUser = {
            id: Date.now().toString(),
            email: email,
            password: password, // In production, this should be hashed
            name: name,
            createdAt: new Date().toISOString(),
            profile: {
                avatar: null,
                bio: '',
                preferences: {
                    notifications: true,
                    emailUpdates: true
                }
            }
        };
        
        users.push(newUser);
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
        
        return { success: true, user: newUser };
    },
    
    // Login user
    login: function(email, password) {
        const users = this.getAllUsers();
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Remove password before storing
            const { password, ...userWithoutPassword } = user;
            localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(userWithoutPassword));
            return { success: true, user: userWithoutPassword };
        }
        
        return { success: false, message: 'Invalid email or password' };
    },
    
    // Logout user
    logout: function() {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    },
    
    // Get current logged in user
    getCurrentUser: function() {
        const userStr = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
        return userStr ? JSON.parse(userStr) : null;
    },
    
    // Check if user is logged in
    isLoggedIn: function() {
        return this.getCurrentUser() !== null;
    },
    
    // Get all users
    getAllUsers: function() {
        const usersStr = localStorage.getItem(STORAGE_KEYS.USERS);
        return usersStr ? JSON.parse(usersStr) : [];
    },
    
    // Update user profile
    updateProfile: function(userId, profileData) {
        const users = this.getAllUsers();
        const userIndex = users.findIndex(u => u.id === userId);
        
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...profileData };
            localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
            
            // Update current user if it's the same user
            const currentUser = this.getCurrentUser();
            if (currentUser && currentUser.id === userId) {
                const { password, ...userWithoutPassword } = users[userIndex];
                localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(userWithoutPassword));
            }
            
            return { success: true, user: users[userIndex] };
        }
        
        return { success: false, message: 'User not found' };
    }
};

// Favorites Management
const FavoritesStorage = {
    // Add movie to favorites
    addFavorite: function(userId, movieId, movieData) {
        const favorites = this.getAllFavorites();
        if (!favorites[userId]) {
            favorites[userId] = [];
        }
        
        // Check if already favorited
        if (!favorites[userId].find(m => m.id === movieId)) {
            favorites[userId].push({
                id: movieId,
                ...movieData,
                addedAt: new Date().toISOString()
            });
            localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
        }
        
        return favorites[userId];
    },
    
    // Remove movie from favorites
    removeFavorite: function(userId, movieId) {
        const favorites = this.getAllFavorites();
        if (favorites[userId]) {
            favorites[userId] = favorites[userId].filter(m => m.id !== movieId);
            localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
        }
        
        return favorites[userId] || [];
    },
    
    // Get user favorites
    getUserFavorites: function(userId) {
        const favorites = this.getAllFavorites();
        return favorites[userId] || [];
    },
    
    // Check if movie is favorited
    isFavorite: function(userId, movieId) {
        const favorites = this.getUserFavorites(userId);
        return favorites.some(m => m.id === movieId);
    },
    
    // Get all favorites
    getAllFavorites: function() {
        const favoritesStr = localStorage.getItem(STORAGE_KEYS.FAVORITES);
        return favoritesStr ? JSON.parse(favoritesStr) : {};
    }
};

// Watchlist Management
const WatchlistStorage = {
    // Add movie to watchlist
    addToWatchlist: function(userId, movieId, movieData) {
        const watchlist = this.getAllWatchlist();
        if (!watchlist[userId]) {
            watchlist[userId] = [];
        }
        
        if (!watchlist[userId].find(m => m.id === movieId)) {
            watchlist[userId].push({
                id: movieId,
                ...movieData,
                addedAt: new Date().toISOString()
            });
            localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(watchlist));
        }
        
        return watchlist[userId];
    },
    
    // Remove movie from watchlist
    removeFromWatchlist: function(userId, movieId) {
        const watchlist = this.getAllWatchlist();
        if (watchlist[userId]) {
            watchlist[userId] = watchlist[userId].filter(m => m.id !== movieId);
            localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(watchlist));
        }
        
        return watchlist[userId] || [];
    },
    
    // Get user watchlist
    getUserWatchlist: function(userId) {
        const watchlist = this.getAllWatchlist();
        return watchlist[userId] || [];
    },
    
    // Get all watchlist
    getAllWatchlist: function() {
        const watchlistStr = localStorage.getItem(STORAGE_KEYS.WATCHLIST);
        return watchlistStr ? JSON.parse(watchlistStr) : {};
    }
};

// Purchases Management
const PurchasesStorage = {
    // Add purchase
    addPurchase: function(userId, movieId, movieData, amount) {
        const purchases = this.getAllPurchases();
        if (!purchases[userId]) {
            purchases[userId] = [];
        }
        
        // Check if already purchased
        if (!purchases[userId].find(p => p.movieId === movieId)) {
            purchases[userId].push({
                movieId: movieId,
                ...movieData,
                amount: amount,
                purchasedAt: new Date().toISOString(),
                transactionId: 'TXN' + Date.now()
            });
            localStorage.setItem(STORAGE_KEYS.PURCHASES, JSON.stringify(purchases));
        }
        
        return purchases[userId];
    },
    
    // Get user purchases
    getUserPurchases: function(userId) {
        const purchases = this.getAllPurchases();
        return purchases[userId] || [];
    },
    
    // Check if movie is purchased
    isPurchased: function(userId, movieId) {
        const purchases = this.getUserPurchases(userId);
        return purchases.some(p => p.movieId === movieId);
    },
    
    // Get all purchases
    getAllPurchases: function() {
        const purchasesStr = localStorage.getItem(STORAGE_KEYS.PURCHASES);
        return purchasesStr ? JSON.parse(purchasesStr) : {};
    }
};

// Watch History Management
const WatchHistoryStorage = {
    // Add to watch history
    addToHistory: function(userId, movieId, movieData, progress = 0) {
        const history = this.getAllHistory();
        if (!history[userId]) {
            history[userId] = [];
        }
        
        const existingIndex = history[userId].findIndex(h => h.movieId === movieId);
        
        if (existingIndex !== -1) {
            // Update existing entry
            history[userId][existingIndex] = {
                ...history[userId][existingIndex],
                ...movieData,
                progress: progress,
                lastWatched: new Date().toISOString()
            };
        } else {
            // Add new entry
            history[userId].unshift({
                movieId: movieId,
                ...movieData,
                progress: progress,
                lastWatched: new Date().toISOString(),
                firstWatched: new Date().toISOString()
            });
        }
        
        // Keep only last 50 entries
        if (history[userId].length > 50) {
            history[userId] = history[userId].slice(0, 50);
        }
        
        localStorage.setItem(STORAGE_KEYS.WATCH_HISTORY, JSON.stringify(history));
        return history[userId];
    },
    
    // Update watch progress
    updateProgress: function(userId, movieId, progress) {
        const history = this.getAllHistory();
        if (history[userId]) {
            const entry = history[userId].find(h => h.movieId === movieId);
            if (entry) {
                entry.progress = progress;
                entry.lastWatched = new Date().toISOString();
                localStorage.setItem(STORAGE_KEYS.WATCH_HISTORY, JSON.stringify(history));
            }
        }
    },
    
    // Get user watch history
    getUserHistory: function(userId) {
        const history = this.getAllHistory();
        return history[userId] || [];
    },
    
    // Get all history
    getAllHistory: function() {
        const historyStr = localStorage.getItem(STORAGE_KEYS.WATCH_HISTORY);
        return historyStr ? JSON.parse(historyStr) : {};
    }
};

// Payment Methods Management
const PaymentMethodsStorage = {
    // Add payment method
    addPaymentMethod: function(userId, methodData) {
        const methods = this.getAllPaymentMethods();
        if (!methods[userId]) {
            methods[userId] = [];
        }
        
        const newMethod = {
            id: Date.now().toString(),
            ...methodData,
            addedAt: new Date().toISOString()
        };
        
        methods[userId].push(newMethod);
        localStorage.setItem(STORAGE_KEYS.PAYMENT_METHODS, JSON.stringify(methods));
        
        return methods[userId];
    },
    
    // Remove payment method
    removePaymentMethod: function(userId, methodId) {
        const methods = this.getAllPaymentMethods();
        if (methods[userId]) {
            methods[userId] = methods[userId].filter(m => m.id !== methodId);
            localStorage.setItem(STORAGE_KEYS.PAYMENT_METHODS, JSON.stringify(methods));
        }
        
        return methods[userId] || [];
    },
    
    // Get user payment methods
    getUserPaymentMethods: function(userId) {
        const methods = this.getAllPaymentMethods();
        return methods[userId] || [];
    },
    
    // Get all payment methods
    getAllPaymentMethods: function() {
        const methodsStr = localStorage.getItem(STORAGE_KEYS.PAYMENT_METHODS);
        return methodsStr ? JSON.parse(methodsStr) : {};
    }
};

// Initialize storage on load
initStorage();

// Make available globally
window.UserStorage = UserStorage;
window.FavoritesStorage = FavoritesStorage;
window.WatchlistStorage = WatchlistStorage;
window.PurchasesStorage = PurchasesStorage;
window.WatchHistoryStorage = WatchHistoryStorage;
window.STORAGE_KEYS = STORAGE_KEYS;

