"use strict"
const editTask = document.querySelector('.btn--edit')
const deleteTask = document.querySelector('.btn--delete')
const completeTask = document.querySelector('#complete-toggle')
const title = document.querySelector('.todo-title')
const description = document.querySelector('.todo-description ')
const taskStatus = document.querySelector('#status')
const daysLeft = document.querySelector('#days_left')
const dueDateEl = document.querySelector('#due_date time')

completeTask.addEventListener('change', function () {
    title.classList.toggle('complete')
    description.classList.toggle('hide-description')
    if (this.checked) {
        taskStatus.textContent = "Done"
        document.documentElement.style.setProperty('--priority-color', 'rgb(8, 172, 8)')
        document.documentElement.style.setProperty('--status-color', 'rgb(8, 172, 8)')
        document.documentElement.style.setProperty('--status-color-background', 'rgba(8, 172, 8, 0.067)')
    } else {
        taskStatus.textContent = "In progress"
        document.documentElement.style.setProperty('--priority-color', 'rgb(157, 20, 20)')
        document.documentElement.style.setProperty('--status-color', 'rgb(157, 20, 20)')
        document.documentElement.style.setProperty('--status-color-background', 'rgba(157, 20, 20, 0.067)')
    }

})
editTask.addEventListener('click', () => {
    console.log('edit task')
})
deleteTask.addEventListener('click', () => {
    console.log('delete task')
})

function getTimeRemaining(dueMs) {
    const diff = dueMs - Date.now()
    const abs = Math.abs(diff)

    const MIN = 60 * 1000
    const HOUR = 60 * MIN
    const DAY = 24 * HOUR

    if (abs < MIN) return 'Due now!'

    const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

    if (diff < 0) {
        if (abs < HOUR) return `Overdue by ${plural(Math.floor(abs / MIN), 'minute')}`
        if (abs < DAY) return `Overdue by ${plural(Math.floor(abs / HOUR), 'hour')}`
        return `Overdue by ${plural(Math.floor(abs / DAY), 'day')}`
    }

    if (diff < HOUR) return `Due in ${plural(Math.floor(diff / MIN), 'minute')}`
    if (diff < DAY) return `Due in ${plural(Math.floor(diff / HOUR), 'hour')}`

    const days = Math.floor(diff / DAY)
    if (days === 1) return 'Due tomorrow'
    return `Due in ${days} days`
}

function updateTimeRemaining() {
    const dueMs = Date.parse(dueDateEl.getAttribute('datetime'))
    daysLeft.textContent = getTimeRemaining(dueMs)
}

updateTimeRemaining()
setInterval(updateTimeRemaining, 60 * 1000)
