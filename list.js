//Kerakli Html taglarga ulanuish

const form = document.querySelector('.content_form')
const input = document.querySelector('.form_input')
const addBtn = document.querySelector('.form_btn')
const todolist = document.querySelector('.todo_list')

form.addEventListener('submit', function (e) {
    e.preventDefault() //site dont reload when submit form
    if (!input.value.trim()) {
        return;
    }
    const list_item = document.createElement('div')
    list_item.classList.add('list_item')
    list_item.innerHTML = `
    <div class="list_item">
                <div class="list_info">
                    <input type="checkbox" class="checkbox">
                    <p class="todo">${input.value.trim()}</p>
                </div>
                <button class="remove_btn">
                    <img src="./img/trash.svg" width="20px" height="20px" alt="">
                </button>
            </div>
        
 `
    todolist.appendChild(list_item)
    input.value = ''
});