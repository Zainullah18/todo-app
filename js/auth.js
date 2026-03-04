/**
 * auth.js - Authentication and Route Protection Logic
 * Handles user registration, login, logout, and redirection.
 */

// Route Protection Logic
document.addEventListener('DOMContentLoaded', () => {
    const currentUser = getCurrentUser();
    const currentPage = window.location.pathname.split('/').pop();

    // If user is logged in and tries to access login/register, redirect to dashboard
    if (currentUser && (currentPage === 'index.html' || currentPage === 'register.html' || currentPage === '')) {
        window.location.href = 'dashboard.html';
    }

    // If user is NOT logged in and tries to access dashboard, redirect to login
    if (!currentUser && currentPage === 'dashboard.html') {
        window.location.href = 'index.html';
    }
});

// Helper function to show errors
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';

        // Hide error after 3 seconds
        setTimeout(() => {
            errorElement.style.display = 'none';
        }, 3000);
    }
}

// Registration Flow
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value.trim();

        if (!email || !password) {
            showError('registerError', 'Email and password are required');
            return;
        }

        const users = getUsers();

        // Check if email already exists
        const userExists = users.some(u => u.email === email);
        if (userExists) {
            showError('registerError', 'Email already exists');
            return;
        }

        // Create new user
        const newUser = {
            id: generateId(),
            email: email,
            password: password
        };

        // Save new user
        users.push(newUser);
        saveUsers(users);

        // Redirect to Login Page
        alert('Registration successful! Please login.');
        window.location.href = 'index.html';
    });
}

// Login Flow
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value.trim();

        if (!email || !password) {
            showError('loginError', 'Email and password are required');
            return;
        }

        const users = getUsers();

        // Find user
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Login successful
            setCurrentUser({ id: user.id, email: user.email });
            window.location.href = 'dashboard.html';
        } else {
            // Login failed
            showError('loginError', 'Invalid email or password');
        }
    });
}

// Logout Flow
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        removeCurrentUser();
        window.location.href = 'index.html';
    });
}
