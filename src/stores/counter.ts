import { defineStore } from "pinia";
import { ref } from "vue";

export const useCounterStore = defineStore("counter", () => {
  const count = ref(0);
  const step = ref(1);
  function increment() {
    count.value += step.value;
  }
  function decrement() {
    count.value -= step.value;
  }
  function reset() {
    count.value = 0;
  }
  return { count, step, increment, decrement, reset };
});
