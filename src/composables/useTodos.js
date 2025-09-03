import { ref, watch } from 'vue'

const STORAGE_KEY = 'todo-super-uiux-v1'

export function useTodos() {
  const todos = ref(load())

  function addTodo(title) {
    const t = {
      id: Date.now() + Math.floor(Math.random()*1000),
      title,
      completed: false,
    }
    todos.value = [t, ...todos.value]
  }

  function toggleTodo(id) {
    todos.value = todos.value.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
  }

  function removeTodo(id) {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  function clearCompleted() {
    todos.value = todos.value.filter(t => !t.completed)
  }

  function editTodo({ id, title }) {
    todos.value = todos.value.map(t => t.id === id ? { ...t, title } : t)
  }

  function setAll(done) {
    todos.value = todos.value.map(t => ({ ...t, completed: done }))
  }

  function reorderTodos({ fromId, toId }) {
    const fromIdx = todos.value.findIndex(t => t.id === fromId)
    const toIdx = todos.value.findIndex(t => t.id === toId)
    if (fromIdx === -1 || toIdx === -1) return
    const copy = todos.value.slice()
    const [moved] = copy.splice(fromIdx, 1)
    copy.splice(toIdx, 0, moved)
    todos.value = copy
  }

  watch(todos, save, { deep: true })

  return { todos, addTodo, toggleTodo, removeTodo, clearCompleted, reorderTodos, editTodo, setAll }
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function save(v) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(v))
  } catch {}
}
