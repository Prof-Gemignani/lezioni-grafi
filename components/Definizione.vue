<script setup>
defineProps({
  titolo: { type: String, default: 'Definizione' }
})
</script>

<template>
  <div class="definizione">
    <div class="etichetta">{{ titolo }}</div>
    <div class="contenuto">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.definizione {
  position: relative;
  background: white;
  border-left: 6px solid var(--buzzi);
  border-radius: 0.8rem;
  padding: 1.8rem 2rem 1.4rem;
  margin-top: 1.5rem;
  box-shadow: 0 10px 25px rgba(0, 77, 58, 0.10);
}

/* la "pillola" verde che sporge in alto */
.etichetta {
  position: absolute;
  top: -0.9rem;
  left: 1.5rem;
  background: var(--buzzi);
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.25rem 0.9rem;
  border-radius: 999px;
}

.contenuto {
  font-size: 1.15rem;
  line-height: 1.6;
  color: var(--buzzi-def);
}
</style>