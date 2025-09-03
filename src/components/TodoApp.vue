<script setup>
import { ref, computed, watch } from 'vue'
import TodoHeader from './todo/TodoHeader.vue'
import TodoInput from './todo/TodoInput.vue'
import TodoList from './todo/TodoList.vue'
import TodoFooter from './todo/TodoFooter.vue'
import { useTodos } from '../composables/useTodos'

const {
  todos,
  addTodo,
  toggleTodo,
  removeTodo,
  clearCompleted,
  reorderTodos,
  editTodo,
  setAll,
} = useTodos()

const filter = ref('all') // all | active | completed
const filteredTodos = computed(() => {
  switch (filter.value) {
    case 'active':
      return todos.value.filter(t => !t.completed)
    case 'completed':
      return todos.value.filter(t => t.completed)
    default:
      return todos.value
  }
})

const remaining = computed(() => todos.value.filter(t => !t.completed).length)

watch(todos, () => {
  // Accessibility announcement on list change
  const live = document.getElementById('live-region')
  if (live) live.textContent = `${todos.value.length} item${todos.value.length!==1?'s':''} in the list`
})
</script>

<template>
  <main class="layout">
    <TodoHeader />

    <section class="card">
      <TodoInput @add="addTodo" />

      <div class="toolbar" role="toolbar" aria-label="Filters and bulk actions">
        <div class="filters" role="tablist" aria-label="Filters">
          <button :class="{active: filter==='all'}" role="tab" aria-selected="filter==='all'" @click="filter='all'">All</button>
          <button :class="{active: filter==='active'}" role="tab" aria-selected="filter==='active'" @click="filter='active'">Active</button>
          <button :class="{active: filter==='completed'}" role="tab" aria-selected="filter==='completed'" @click="filter='completed'">Completed</button>
        </div>
        <div class="bulk">
          <button class="soft" @click="setAll(true)">Mark all done</button>
          <button class="soft" @click="setAll(false)">Unmark all</button>
          <button class="danger" @click="clearCompleted">Clear completed</button>
        </div>
      </div>

      <TodoList
        :todos="filteredTodos"
        @toggle="toggleTodo"
        @remove="removeTodo"
        @reorder="reorderTodos"
        @edit="editTodo"
      />

      <TodoFooter :remaining="remaining" />
    </section>

    <div id="live-region" class="sr-only" aria-live="polite"></div>
  </main>
</template>

<style scoped>
.layout {
  display: grid;
  gap: 1.25rem;
}
.card {
  background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(0,0,0,0.08));
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 18px;
  padding: 1rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
  padding: .5rem .25rem;
}
.filters {
  display: inline-flex;
  gap: .5rem;
  background: rgba(255,255,255,0.06);
  padding: .25rem;
  border-radius: 999px;
}
.filters button {
  padding: .5rem .9rem;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
}
.filters button.active {
  background: linear-gradient(180deg, #6b9fff, #4b6aff);
  color: white;
  box-shadow: 0 6px 18px rgba(75,106,255,.35);
}
.bulk {
  display: inline-flex;
  gap: .5rem;
}
button.soft {
  background: rgba(255,255,255,0.06);
}
button.danger {
  background: linear-gradient(180deg, #ff7070, #ff4b4b);
  color: #fff;
}

/* Responsive */
@media (max-width: 640px) {
  .toolbar { flex-direction: column; align-items: stretch }
  .bulk { justify-content: space-between }
}
</style>
