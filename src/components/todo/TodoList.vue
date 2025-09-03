<script setup>
import { ref, nextTick } from 'vue'

const props = defineProps({
  todos: { type: Array, required: true },
})
const emit = defineEmits(['toggle', 'remove', 'reorder', 'edit'])

const draggingId = ref(null)
const editingId = ref(null)
const editingText = ref('')

function onDragStart(e, id) {
  draggingId.value = id
  e.dataTransfer?.setData('text/plain', String(id))
}
function onDragOver(e) {
  e.preventDefault()
}
function onDrop(e, overId) {
  e.preventDefault()
  const fromId = Number(e.dataTransfer?.getData('text/plain'))
  if (fromId === overId) return
  emit('reorder', { fromId, toId: overId })
  draggingId.value = null
}
function startEdit(todo) {
  editingId.value = todo.id
  editingText.value = todo.title
  nextTick(() => {
    const input = document.getElementById('edit-' + todo.id)
    input?.focus()
    input?.select()
  })
}
function commitEdit(todo) {
  const value = editingText.value.trim()
  if (!value) return cancelEdit()
  emit('edit', { id: todo.id, title: value })
  editingId.value = null
}
function cancelEdit() {
  editingId.value = null
}
</script>

<template>
  <ul class="list" role="list">
    <li
      v-for="todo in props.todos"
      :key="todo.id"
      class="item"
      draggable="true"
      @dragstart="e => onDragStart(e, todo.id)"
      @dragover="onDragOver"
      @drop="e => onDrop(e, todo.id)"
      :aria-grabbed="draggingId===todo.id"
    >
      <label class="row">
        <input type="checkbox" :checked="todo.completed" @change="$emit('toggle', todo.id)" :aria-label="`Toggle ${todo.title}`" />
        <span v-if="editingId!==todo.id" class="title" :class="{done: todo.completed}" @dblclick="startEdit(todo)">{{ todo.title }}</span>
        <input
          v-else
          class="edit"
          :id="'edit-'+todo.id"
          v-model="editingText"
          @blur="() => commitEdit(todo)"
          @keyup.enter="() => commitEdit(todo)"
          @keyup.esc="cancelEdit"
        />
      </label>
      <div class="actions">
        <button class="ghost" @click="startEdit(todo)" aria-label="Edit">Edit</button>
        <button class="ghost danger" @click="$emit('remove', todo.id)" aria-label="Delete">Delete</button>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.list {
  list-style: none;
  margin: .5rem 0 0;
  padding: 0;
}
.item {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: .5rem;
  padding: .6rem .75rem;
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 12px;
  background: rgba(0,0,0,0.15);
  transition: transform .12s ease, background .2s ease, border-color .2s ease;
}
.item + .item { margin-top: .5rem }
.item[aria-grabbed="true"], .item:focus-within {
  transform: scale(1.01);
  border-color: #6b9fff;
  background: rgba(107,159,255,0.12);
}
.row { display: grid; grid-template-columns: auto 1fr; gap: .6rem; align-items: center }
.title.done { text-decoration: line-through; opacity: .6 }
.edit {
  width: 100%;
  padding: .5rem .6rem;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.2);
}
.actions { display: inline-flex; gap: .25rem }
button.ghost { background: transparent; padding: .4rem .6rem }
button.ghost.danger { color: #ff8080 }
</style>
