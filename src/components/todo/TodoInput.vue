<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])
const text = ref('')

function submit() {
  const value = text.value.trim()
  if (!value) return
  emit('add', value)
  text.value = ''
}
</script>

<template>
  <form class="input" @submit.prevent="submit" aria-label="Add a task">
    <input v-model="text" type="text" placeholder="What needs to be done?" aria-label="Task title" />
    <button type="submit" :disabled="!text.trim()" aria-label="Add task">Add</button>
  </form>
</template>

<style scoped>
.input {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: .5rem;
  margin-bottom: .75rem;
}
input[type="text"] {
  padding: .9rem 1rem;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.15);
  background: rgba(255,255,255,0.06);
}
button[type="submit"] {
  padding: .9rem 1.2rem;
  border-radius: 12px;
  background: linear-gradient(180deg, #34d399, #10b981);
  color: #062a22;
  font-weight: 700;
}
button[disabled] {
  filter: grayscale(1) brightness(.7);
  cursor: not-allowed;
}
</style>
