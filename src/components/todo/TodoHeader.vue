<template>
  <header class="hero">
    <div class="title">
      <h1>Tasks</h1>
      <p class="subtitle">Epic, fast, and delightful to‑do list</p>
    </div>
  </header>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1rem;
}
.title h1 {
  margin: 0;
  font-size: clamp(1.8rem, 2.6vw + 1rem, 2.6rem);
  letter-spacing: .5px;
}
.subtitle {
  margin: .25rem 0 0;
  opacity: .8;
}
</style>
