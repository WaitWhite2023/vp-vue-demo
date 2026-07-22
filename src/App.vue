<script setup lang="ts">
import Counter from "./components/Counter.vue";
</script>

<template>
  <main
    class="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-6"
  >
    <div class="max-w-md w-full text-center space-y-8">
      <header class="space-y-2">
        <h1 class="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Vue 3 + Vite+ + Pinia
        </h1>
        <p class="text-slate-600 dark:text-slate-400">A minimal starter, ready to extend.</p>
      </header>
      <Counter />
    </div>
  </main>
</template>
