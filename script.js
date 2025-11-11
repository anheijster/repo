// ============================================
// CONTADOR INTERACTIVO
// ============================================
let counter = 0;
const counterElement = document.getElementById('counter');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

// Función para actualizar el contador
function updateCounter() {
    counterElement.textContent = counter;
    // Efecto visual cuando cambia el contador
    counterElement.style.transform = 'scale(1.2)';
    setTimeout(() => {
        counterElement.style.transform = 'scale(1)';
    }, 200);
}

// Event listeners para los botones del contador
incrementBtn.addEventListener('click', () => {
    counter++;
    updateCounter();
});

decrementBtn.addEventListener('click', () => {
    counter--;
    updateCounter();
});

resetBtn.addEventListener('click', () => {
    counter = 0;
    updateCounter();
});

// ============================================
// FORMULARIO DE CONTACTO
// ============================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simulación de envío
    formMessage.textContent = `¡Gracias ${name}! Tu mensaje ha sido enviado. Te responderemos a ${email} pronto.`;
    formMessage.className = 'message success';
    
    // Limpiar el formulario después de 3 segundos
    setTimeout(() => {
        contactForm.reset();
        formMessage.className = 'message';
        formMessage.textContent = '';
    }, 5000);
});

// ============================================
// LISTA DE TAREAS
// ============================================
let todos = [];
const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');

// Cargar tareas desde localStorage al cargar la página
function loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
        renderTodos();
    }
}

// Guardar tareas en localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Agregar nueva tarea
function addTodo() {
    const text = todoInput.value.trim();
    if (text === '') {
        alert('Por favor, escribe una tarea');
        return;
    }
    
    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    todos.push(todo);
    saveTodos();
    renderTodos();
    todoInput.value = '';
    todoInput.focus();
}

// Eliminar tarea
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
}

// Toggle completado
function toggleTodo(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            todo.completed = !todo.completed;
        }
        return todo;
    });
    saveTodos();
    renderTodos();
}

// Renderizar lista de tareas
function renderTodos() {
    todoList.innerHTML = '';
    
    if (todos.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.textContent = 'No hay tareas. ¡Agrega una nueva!';
        emptyMessage.style.textAlign = 'center';
        emptyMessage.style.color = '#718096';
        emptyMessage.style.padding = '20px';
        todoList.appendChild(emptyMessage);
        return;
    }
    
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        const span = document.createElement('span');
        span.textContent = todo.text;
        span.addEventListener('click', () => toggleTodo(todo.id));
        
        const button = document.createElement('button');
        button.textContent = 'Eliminar';
        button.addEventListener('click', () => deleteTodo(todo.id));
        
        li.appendChild(span);
        li.appendChild(button);
        todoList.appendChild(li);
    });
}

// Event listeners para la lista de tareas
addTodoBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// ============================================
// INICIALIZACIÓN
// ============================================
// Cargar tareas guardadas cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
    console.log('Página cargada correctamente');
});

