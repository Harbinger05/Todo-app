const themeSwitcherBtn = document.querySelector('.todo-header__logo')
const todoInput = document.querySelector('#todo-input__input')
const todoAddBtn = document.querySelector('.todo-input__add-btn')
const todoListContainer = document.querySelector('.todo-list')
const filterBtns = document.querySelectorAll('.todo-filters__btn')

// Theme switch Functionality
themeSwitcherBtn.addEventListener('click', () => {
    const body = document.body

    body.classList.toggle('dark-mode')

    if (body.classList.contains('dark-mode')) {
        themeSwitcherBtn.src = 'images/icon-sun.svg'
    }
    else {
        themeSwitcherBtn.src = 'images/icon-moon.svg'
    }
})


let todos = [
    {
        id: 1,
        content: 'Complete online javaScript course',
        completed: true,
    },
    {
        id: 2,
        content: 'Jog around the park 3x',
        completed: false,
    },
    {
        id: 3,
        content: '10 minutes meditation',
        completed: false,
    },
    {
        id: 4,
        content: 'Read for 1 hour',
        completed: false,
    },
    {
        id: 5,
        content: 'Pick up groceries',
        completed: false,
    },
    {
        id: 6,
        content: 'Complete todo app on Frontend Mentor',
        completed: false,
    }
]

// Rendering the TODO date from the array
function renderTODOS(list) {
    todoListContainer.innerHTML = ''

    list.forEach(todo => {
        const article = document.createElement('article')
        article.className = 'todo-list__item'

        article.innerHTML = `
        <div class="todo-list__checkbox-content-wrapper">
        <button class="todo-list__item-check-box todo-input__add-btn ${todo.completed ? 'todo-list__item-check-box--gradient' : ''}" data-id= '${todo.id}'>
        <img src="images/icon-check.svg" alt="check">
        </button>
        <p class="todo-list__item-text ${todo.completed ? 'completed' : ''}">${todo.content}</p>
        </div>

        <button class="todo-list__item-delete-btn">
        <img src="images/icon-cross.svg" alt="cross" data-delete= '${todo.id}'>
        </button>
        `

        todoListContainer.appendChild(article)
    })

    const remainingTodos = todos.filter(t => !t.completed).length
    document.querySelector('.todo-filters__item-left').textContent = `${remainingTodos} Items Left`
}

// Creating new TODO on every button click and pushing it to the TODOS aarray
todoAddBtn.addEventListener('click', () => {
    const inputValue = todoInput.value.trim()

    if (!inputValue) return

    const newTodo = {
        id: Date.now(),
        content: inputValue,
        completed: false,
    }

    todos.push(newTodo)
    renderTODOS(todos)

    todoInput.value = ''
})

todoListContainer.addEventListener('click', (e) => {
    // check toggle functionality
    if (e.target.closest('.todo-list__item-check-box')) {
        const id = Number(e.target.closest('.todo-list__item-check-box').dataset.id)

        const todo = todos.find(t => t.id === id)
        todo.completed = !todo.completed

        renderTODOS(todos)
    }

    // Delete functionality
    if (e.target.dataset.delete) {
        const id = Number(e.target.dataset.delete)

        todos = todos.filter(t => t.id !== id)

        renderTODOS(todos)
    }
})

// Adding filter functionality
let selectedType = 'all'

function filteredTODOS() {
    if (selectedType === 'active') {
        return todos.filter(t => !t.completed)
    }

    if (selectedType === 'completed') {
        return todos.filter(t => t.completed)
    }

    return todos
}

filterBtns.forEach(button => {
    button.addEventListener('click', () => {

        filterBtns.forEach(b => b.classList.remove('todo-filters__btn--active-state'))

        button.classList.add('todo-filters__btn--active-state')
        
        selectedType = button.dataset.type
        renderTODOS(filteredTODOS())
    })
})

renderTODOS(todos)