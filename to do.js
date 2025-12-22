const input = document.getElementById('todoInput')
const addBtn = document.getElementById('addBtn')
const list = document.getElementById('todoList')
const totalCount = document.getElementById('totalCount')
const completedCount = document.getElementById('completedCount')
const clearBtn = document.getElementById('clearBtn')

let total = 0
let completed = 0

addBtn.addEventListener('click', () => {
  const text = input.value.trim()
  if (!text) {
    alert('Please enter a todo')
    return
  }
  const li = document.createElement('li')
  const span = document.createElement('span')
  span.textContent = text
  const completeBtn = document.createElement('button')
  completeBtn.textContent = 'Complete'
  const deleteBtn = document.createElement('button')
  deleteBtn.textContent = 'Delete'
  li.appendChild(span)
  li.appendChild(completeBtn)
  li.appendChild(deleteBtn)
  list.appendChild(li)
  input.value = ''
  total++
  totalCount.textContent = total

  completeBtn.addEventListener('click', () => {
    li.classList.toggle('completed')
    if (li.classList.contains('completed')) {
      completed++
    } else {
      completed--
    }
    completedCount.textContent = completed
  })

  deleteBtn.addEventListener('click', () => {
    if (li.classList.contains('completed')) {
      completed--
    }
    list.removeChild(li)
    total--
    totalCount.textContent = total
    completedCount.textContent = completed
  })
})

clearBtn.addEventListener('click', () => {
  list.innerHTML = ''
  total = 0
  completed = 0
  totalCount.textContent = total
  completedCount.textContent = completed
})
