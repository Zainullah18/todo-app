/**
 * dashboard.js - Task Management Logic
 * Handles CRUD operations and UI updates for tasks on the dashboard.
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------
    // Initialization
    // ----------------------

    const currentUser = getCurrentUser();

    // Safety check - should be handled by auth.js, but double checking
    if (!currentUser) return;

    // Display user email in header
    const userEmailDisplay = document.getElementById('userEmailDisplay');
    if (userEmailDisplay) {
        userEmailDisplay.textContent = currentUser.email;
    }

    // DOM Elements
    const taskForm = document.getElementById('taskForm');
    const taskTitle = document.getElementById('taskTitle');
    const taskDescription = document.getElementById('taskDescription');
    const tasksContainer = document.getElementById('tasksContainer');
    const totalTasksCount = document.getElementById('totalTasksCount');
    const completedTasksCount = document.getElementById('completedTasksCount');
    const emptyState = document.getElementById('emptyState');

    // Load initial tasks
    renderTasks();

    // ----------------------
    // Event Listeners
    // ----------------------

    // Add new task
    if (taskForm) {
        taskForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const title = taskTitle.value.trim();
            const description = taskDescription.value.trim();

            if (!title) return; // Title is required (HTML5 validation should catch this)

            const newTask = {
                id: generateId(),
                title: title,
                description: description,
                isCompleted: false,
                userId: currentUser.id
            };

            const todos = getTodos();
            todos.push(newTask);
            saveTodos(todos);

            // Reset form and UI
            taskForm.reset();
            renderTasks();
        });
    }

    // ----------------------
    // Core Functions
    // ----------------------

    /**
     * Render the list of tasks for the current user
     */
    function renderTasks() {
        const todos = getTodos();
        // Filter tasks to only show those belonging to the current user
        const userTodos = todos.filter(todo => todo.userId === currentUser.id);

        // Update stats
        const completedCount = userTodos.filter(todo => todo.isCompleted).length;
        totalTasksCount.textContent = userTodos.length;
        completedTasksCount.textContent = completedCount;

        // Clear container (keep empty state hidden initially)
        tasksContainer.innerHTML = '';

        if (userTodos.length === 0) {
            // Show empty state if no tasks
            emptyState.style.display = 'flex';
            tasksContainer.appendChild(emptyState);
            return;
        }

        // Hide empty state
        emptyState.style.display = 'none';

        // Sort tasks (incomplete first, then by creation order implicitly)
        userTodos.sort((a, b) => {
            if (a.isCompleted === b.isCompleted) return 0;
            return a.isCompleted ? 1 : -1;
        });

        // Add task cards to container
        userTodos.forEach(todo => {
            const taskCard = createTaskElement(todo);
            tasksContainer.appendChild(taskCard);
        });
    }

    /**
     * Create DOM element for a single task
     * @param {Object} todo Task object
     * @returns {HTMLElement} Task card element
     */
    function createTaskElement(todo) {
        const card = document.createElement('div');
        card.className = `task-card ${todo.isCompleted ? 'completed' : ''}`;
        card.dataset.id = todo.id;

        card.innerHTML = `
            <div class="task-content">
                <div class="task-header">
                    <label class="checkbox-container">
                        <input type="checkbox" class="task-checkbox" ${todo.isCompleted ? 'checked' : ''}>
                        <span class="checkmark"></span>
                    </label>
                    <h4 class="task-title ${todo.isCompleted ? 'text-muted' : ''}">${escapeHTML(todo.title)}</h4>
                </div>
                ${todo.description ? `<p class="task-description ${todo.isCompleted ? 'text-muted' : ''}">${escapeHTML(todo.description)}</p>` : ''}
                <span class="task-status badge ${todo.isCompleted ? 'badge-success' : 'badge-warning'}">
                    ${todo.isCompleted ? 'Completed' : 'Pending'}
                </span>
            </div>
            <div class="task-actions">
                <button type="button" class="btn-icon text-danger delete-btn" title="Delete Task">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        // Add event listeners to newly created elements

        // Toggle completion
        const checkbox = card.querySelector('.task-checkbox');
        checkbox.addEventListener('change', () => {
            toggleTaskStatus(todo.id);
        });

        // Delete task
        const deleteBtn = card.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            deleteTask(todo.id);
        });

        return card;
    }

    /**
     * Toggle the completion status of a task
     * @param {string} taskId ID of the task to toggle
     */
    function toggleTaskStatus(taskId) {
        const todos = getTodos();
        const todoIndex = todos.findIndex(t => t.id === taskId);

        if (todoIndex !== -1) {
            todos[todoIndex].isCompleted = !todos[todoIndex].isCompleted;
            saveTodos(todos);
            renderTasks();
        }
    }

    /**
     * Delete a task
     * @param {string} taskId ID of the task to delete
     */
    function deleteTask(taskId) {
        let todos = getTodos();
        todos = todos.filter(t => t.id !== taskId);
        saveTodos(todos);
        renderTasks();
    }

    /**
     * Basic HTML escaping to prevent XSS
     * @param {string} str String to escape
     * @returns {string} Escaped string
     */
    function escapeHTML(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
});
