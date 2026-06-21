// ----- Home Page: Greeting -----
const greetBtn = document.getElementById('greetBtn');
const greetOutput = document.getElementById('greetOutput');
if (greetBtn) {
    greetBtn.addEventListener('click', () => {
        greetOutput.textContent = '🟨 Hello, JavaScript! Keep coding!';
    });
}

// ----- Basics: Age Check -----
const ageInput = document.getElementById('ageInput');
const checkAgeBtn = document.getElementById('checkAgeBtn');
const ageOutput = document.getElementById('ageOutput');
if (checkAgeBtn) {
    checkAgeBtn.addEventListener('click', () => {
        const age = parseInt(ageInput.value);
        if (isNaN(age) || age < 0) {
            ageOutput.textContent = '⚠️ Please enter a valid age.';
        } else if (age >= 18) {
            ageOutput.textContent = '✅ You are old enough to vote!';
        } else {
            ageOutput.textContent = '❌ Too young to vote.';
        }
    });
}

// ----- Functions: Greet -----
const nameInput = document.getElementById('nameInput');
const greetFnBtn = document.getElementById('greetFnBtn');
const greetFnOutput = document.getElementById('greetFnOutput');
if (greetFnBtn) {
    greetFnBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        if (name === '') {
            greetFnOutput.textContent = '⚠️ Please enter a name.';
        } else {
            // Mimicking a function
            function greet(name) {
                return '👋 Hello, ' + name + '! Welcome to functions.';
            }
            greetFnOutput.textContent = greet(name);
        }
    });
}

// ----- Data Structures: Shopping List -----
const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addItemBtn');
const showBtn = document.getElementById('showListBtn');
const listOutput = document.getElementById('listOutput');
let shoppingList = [];
if (addBtn) {
    addBtn.addEventListener('click', () => {
        const item = itemInput.value.trim();
        if (item === '') {
            listOutput.textContent = '⚠️ Please enter an item.';
        } else {
            shoppingList.push(item);
            itemInput.value = '';
            listOutput.textContent = '✅ Added "' + item + '". Click "Show list".';
        }
    });
}
if (showBtn) {
    showBtn.addEventListener('click', () => {
        if (shoppingList.length === 0) {
            listOutput.textContent = '📭 The list is empty.';
        } else {
            listOutput.textContent = '🛒 ' + shoppingList.join(', ');
        }
    });
}

// ----- File I/O: Note Saver -----
const noteInput = document.getElementById('noteInput');
const saveNoteBtn = document.getElementById('saveNoteBtn');
const readNoteBtn = document.getElementById('readNoteBtn');
const noteOutput = document.getElementById('noteOutput');
if (saveNoteBtn) {
    saveNoteBtn.addEventListener('click', () => {
        const text = noteInput.value.trim();
        if (text === '') {
            noteOutput.textContent = '⚠️ Write something first.';
        } else {
            localStorage.setItem('js_note', text);
            noteOutput.textContent = '💾 Note saved! (in your browser)';
        }
    });
}
if (readNoteBtn) {
    readNoteBtn.addEventListener('click', () => {
        const saved = localStorage.getItem('js_note');
        if (saved) {
            noteOutput.textContent = '📄 ' + saved;
        } else {
            noteOutput.textContent = '📭 No note found. Save one first.';
        }
    });
}

// ----- Classes: Pet Creator -----
const petName = document.getElementById('petName');
const petAge = document.getElementById('petAge');
const createPetBtn = document.getElementById('createPetBtn');
const petOutput = document.getElementById('petOutput');
if (createPetBtn) {
    createPetBtn.addEventListener('click', () => {
        const name = petName.value.trim();
        const age = parseInt(petAge.value);
        if (name === '' || isNaN(age) || age < 0) {
            petOutput.textContent = '⚠️ Please enter a valid name and age.';
            return;
        }
        // Class definition
        class Pet {
            constructor(name, age) {
                this.name = name;
                this.age = age;
            }
            describe() {
                return this.name + ' is ' + this.age + ' years old. 🐾';
            }
        }
        const myPet = new Pet(name, age);
        petOutput.textContent = '🐶 ' + myPet.describe();
        petName.value = '';
        petAge.value = '';
    });
}

// ----- Projects: To-Do List -----
const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');

if (addTodoBtn) {
    addTodoBtn.addEventListener('click', () => {
        const task = todoInput.value.trim();
        if (task === '') return;
        const li = document.createElement('li');
        li.textContent = task;
        const doneBtn = document.createElement('button');
        doneBtn.textContent = '✓ Done';
        doneBtn.className = 'done';
        doneBtn.addEventListener('click', () => {
            li.style.textDecoration = 'line-through';
            li.style.opacity = '0.6';
            doneBtn.disabled = true;
        });
        li.appendChild(doneBtn);
        todoList.appendChild(li);
        todoInput.value = '';
    });
}

// ----- Projects: Calculator -----
const calcNum1 = document.getElementById('calcNum1');
const calcNum2 = document.getElementById('calcNum2');
const calcOutput = document.getElementById('calcOutput');
document.querySelectorAll('[data-op]').forEach(btn => {
    btn.addEventListener('click', () => {
        const a = parseFloat(calcNum1.value);
        const b = parseFloat(calcNum2.value);
        if (isNaN(a) || isNaN(b)) {
            calcOutput.textContent = '⚠️ Please enter two numbers.';
            return;
        }
        let result;
        switch (btn.dataset.op) {
            case 'add': result = a + b; break;
            case 'sub': result = a - b; break;
            case 'mul': result = a * b; break;
            case 'div': result = b !== 0 ? a / b : 'Error (divide by zero)'; break;
            default: result = '?';
        }
        calcOutput.textContent = '🧮 Result: ' + result;
    });
});

// ----- Projects: Random Quote -----
const quoteBtn = document.getElementById('quoteBtn');
const quoteOutput = document.getElementById('quoteOutput');
const quotes = [
    "JavaScript is the language of the web.",
    "Code is poetry.",
    "Simplicity is the ultimate sophistication.",
    "First, solve the problem. Then, write the code.",
    "Programs must be written for people to read, and only incidentally for machines to execute."
];
if (quoteBtn) {
    quoteBtn.addEventListener('click', () => {
        const random = quotes[Math.floor(Math.random() * quotes.length)];
        quoteOutput.textContent = '💬 ' + random;
    });
}