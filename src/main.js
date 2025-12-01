import store from './store.js';
import { addToDo, deleteToDo } from './actions.js';

// DOM Elements
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');

// Helper to create delete icon SVG
const createDeleteIcon = () => {
  return `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  `;
};

// Render Function
const render = () => {
  const state = store.getState();
  const todos = state.todos;

  // Clear current list
  todoList.innerHTML = '';

  if (todos.length === 0) {
    emptyState.classList.add('visible');
  } else {
    emptyState.classList.remove('visible');
    
    todos.forEach((todo) => {
      const li = document.createElement('li');
      li.className = 'todo-item';
      
      const span = document.createElement('span');
      span.className = 'todo-text';
      span.textContent = todo.text;
      
      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.innerHTML = createDeleteIcon();
      deleteBtn.onclick = () => {
        // Add fade out animation before deleting
        li.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => {
          store.dispatch(deleteToDo(todo.id));
        }, 300);
      };
      
      li.appendChild(span);
      li.appendChild(deleteBtn);
      todoList.appendChild(li);
    });
  }
};

// Event Listeners
addBtn.addEventListener('click', () => {
  const text = todoInput.value.trim();
  if (text) {
    store.dispatch(addToDo(text));
    todoInput.value = '';
    todoInput.focus();
  }
});

todoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});

// Initial Render and Subscribe
render();
store.subscribe(render);
