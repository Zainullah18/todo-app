/**
 * storage.js - Local Storage Management
 * Handles all interactions with the browser's localStorage API.
 */

const USERS_KEY = 'users';
const TODOS_KEY = 'todos';
const CURRENT_USER_KEY = 'currentUser';

// ----------------------
// User Storage Functions
// ----------------------

/**
 * Get all registered users
 * @returns {Array} Array of user objects
 */
function getUsers() {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
}

/**
 * Save users array to localStorage
 * @param {Array} users Array of user objects
 */
function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// ----------------------
// Active Session Storage Function
// ----------------------

/**
 * Set the current logged-in user
 * @param {Object} user User object
 */
function setCurrentUser(user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

/**
 * Get the current logged-in user
 * @returns {Object|null} User object or null if not logged in
 */
function getCurrentUser() {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
}

/**
 * Remove current user session (Logout)
 */
function removeCurrentUser() {
    localStorage.removeItem(CURRENT_USER_KEY);
}

// ----------------------
// Todo Storage Functions
// ----------------------

/**
 * Get all todos
 * @returns {Array} Array of todo objects
 */
function getTodos() {
    const todos = localStorage.getItem(TODOS_KEY);
    return todos ? JSON.parse(todos) : [];
}

/**
 * Save todos array to localStorage
 * @param {Array} todos Array of todo objects
 */
function saveTodos(todos) {
    localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
}

/**
 * Generate a unique ID
 * @returns {string} Unique identifier string
 */
function generateId() {
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15);
}
