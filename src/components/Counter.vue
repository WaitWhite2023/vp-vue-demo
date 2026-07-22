<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useCounterStore } from "../stores/counter";
import { Minus, Plus, RotateCcw } from "lucide-vue-next";
import { cn } from "../lib/utils";

const store = useCounterStore();
const { count } = storeToRefs(store);

const buttonClass =
  "inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 shadow-sm transition hover:bg-slate-50 dark:hover:bg-slate-700 active:scale-95";
</script>

<template>
  <section class="rounded-2xl bg-white dark:bg-slate-800 p-8 shadow-lg space-y-6">
    <div class="text-6xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
      {{ count }}
    </div>
    <div class="flex items-center justify-center gap-3">
      <button :class="buttonClass" @click="store.decrement" aria-label="Decrement">
        <Minus class="h-4 w-4" />
      </button>
      <button :class="buttonClass" @click="store.reset" aria-label="Reset">
        <RotateCcw class="h-4 w-4" />
      </button>
      <button :class="buttonClass" @click="store.increment" aria-label="Increment">
        <Plus class="h-4 w-4" />
      </button>
    </div>
  </section>
</template>
