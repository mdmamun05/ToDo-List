const addTodoBtn = document.getElementById("addTodoBtn");
const inputTag = document.getElementById("todoInput");
const todoListUl = document.getElementById("todoList");

let todoText;
let todos = [];
let todosString = localStorage.getItem("todos")

if(todosString){
    todos = JSON.parse(todosString)
}

const populatedTodos = ()=> {
    let string = ""

    
    for (const todo of todos) {
        string +=`<li class="todo-item">
            <input type="checkbox" class="todo-checkbox" checked>
            <span class="todo-text">${todo.title}</span>
            <button class="delete-btn">×</button>
        </li>`
    }
    todoListUl.innerHTML = string;     
}

addTodoBtn.addEventListener("click", ()=>{
    todoText = inputTag.value
    inputTag.value = ""
    console.log(todoText)
    console.log("Input done")
    let todo = {
        id : todos.length,
        title: todoText,
        isCompleted: false
    }
    todos.push(todo)
    localStorage.setItem("todos", JSON.stringify(todos))
} )


populatedTodos()

// check the todos.............

const todoCheckboxes = document.querySelectorAll(".todo-checkbox");

todoCheckboxes.forEach((element) =>{
    
    element.addEventListener("click", (e)=>{
        if(e.target.checked){
        element.parentNode.classList.add("Completed")

        todos = todos.map(todo =>{
            if("todo-" + todo.id == element.parentNode.id){
                return{...todo, isCompleted: false}
            }
        })
    }else{
        element.parentNode.classList.remove("Completed")
    }

    })  
    
})

//when  click cross button then delete the task

let deletebtns = document.querySelectorAll(".delete-btn")

deletebtns.forEach((element) =>{
    element.addEventListener("click", (e)=>{
        console.log(e.target.parentNode.id)
        console.log("work")
        todos = todos.filter((todo)=>{
            return("todo-" + todo.id) !== (e.target.parentNode.id);
        })
        localStorage.setItem("todos", JSON.stringify(todos));
        populatedTodos()
    })
})


