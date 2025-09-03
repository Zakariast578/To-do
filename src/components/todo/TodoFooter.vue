<script setup>
const props = defineProps({
  remaining: { type: Number, required: true }
})
</script>

<template>
  <footer class="footer" aria-live="polite">
    <span>{{ props.remaining }} item{{ props.remaining === 1 ? '' : 's' }} left</span>
    <span class="hint">Tip: double‑click a task to edit</span>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: .5rem;
  margin-top: .5rem;
  border-top: 1px dashed rgba(255,255,255,0.2);
  font-size: .95rem;
}
.hint {
  opacity: .7;
}
</style>
