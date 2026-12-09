import type { PkwEinheitDto } from "@/api/client";

import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const usePkweinheitStore = defineStore("pkweinheitStore", () => {
  // ref()s become state properties
  const pkwEinheit = ref<PkwEinheitDto>({} as PkwEinheitDto);
  // computed()s become getters
  const getPkwEinheit = computed(() => pkwEinheit.value);
  // function()s become actions
  function setPkwEinheit(payload: PkwEinheitDto) {
    pkwEinheit.value = payload;
  }

  return {
    getPkwEinheit,
    setPkwEinheit,
  };
});
