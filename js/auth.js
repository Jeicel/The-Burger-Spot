// Authentication functions
function login(email, password) {
    const normalized = (email || '').trim().toLowerCase();
    const user = database.users.find(u => ((u.email || '').trim().toLowerCase() === normalized) && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateUIForUser();
        showNotification(`Welcome back, ${user.name}!`);
        
        // Redirect based on previous page or to home
        const urlParams = new URLSearchParams(window.location.search);
        const redirect = urlParams.get('redirect') || 'index.html';
        window.location.href = redirect;
        return true;
    } else {
        showNotification('Invalid email or password', 'error');
        return false;
    }
}

function register(name, email, password, confirmPassword) {
    // Validation
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return false;
    }
    const normalized = (email || '').trim().toLowerCase();
    if (database.users.find(u => ((u.email || '').trim().toLowerCase() === normalized))) {
        showNotification('Email already registered', 'error');
        return false;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return false;
    }
    
    // Create new user
    const newUser = {
        id: database.users.length + 1,
        name: name,
        // store normalized email
        email: normalized,
        password: password,
        role: 'customer'
    };
    
    database.users.push(newUser);
    
    // Save updated users array to localStorage
    localStorage.setItem('users', JSON.stringify(database.users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    updateUIForUser();
    showNotification(`Account created successfully! Welcome, ${name}!`);
    
    // Redirect to home
    window.location.href = 'index.html';
    return true;
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUIForUser();
    showNotification('You have been logged out');
    window.location.href = 'index.html';
}

// Setup login form
function setupLoginForm() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        console.log('setupLoginForm: loginForm found, attaching submit handler');
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            login(email, password);
        });
    }
}

// Setup register form
function setupRegisterForm() {
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('register-name').value;
            const email = document.getElementById('register-email').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;
            register(name, email, password, confirmPassword);
        });
    }
}

// Setup auth tabs
function setupAuthTabs() {
    const authTabs = document.querySelectorAll('.auth-tab');
    if (authTabs.length > 0) {
        authTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Update active tab
                authTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Show corresponding content
                const authContents = document.querySelectorAll('.auth-content');
                authContents.forEach(content => {
                    content.classList.add('hidden');
                    if (content.id === `${tabId}-content`) {
                        content.classList.remove('hidden');
                    }
                });
            });
        });
    }
}

// Setup logout button
function setupLogoutButton() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
}

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', function() {
    setupLogoutButton();
});