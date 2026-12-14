import type { HochrechnungsfaktorDto } from "@/api/client";

import { defineStore } from "pinia";
import { computed, ref } from "vue";

import DefaultObjectCreator from "@/util/DefaultObjectCreator";

export const useHochrechnungsfaktorStore = defineStore(
  "hochrechnungsfaktorStore",
  () => {
    const hochrechnungsfaktoren = ref<Array<HochrechnungsfaktorDto>>([]);
    const getHochrechnungsfaktorenWithDefaultAtFirstPosition = computed(() => {
      const defaultFactors = hochrechnungsfaktoren.value.filter(
        (hochrechnungsfaktor) => hochrechnungsfaktor.defaultFaktor
      );
      const nonDefaultFactors = hochrechnungsfaktoren.value.filter(
        (hochrechnungsfaktor) => !hochrechnungsfaktor.defaultFaktor
      );
      return defaultFactors.concat(nonDefaultFactors);
    });
    const getStandardHochrechnungsfaktor = computed(() => {
      let standardFaktor: HochrechnungsfaktorDto =
        DefaultObjectCreator.createDefaultHochrechnungsfaktorDto();
      hochrechnungsfaktoren.value.forEach((faktor: HochrechnungsfaktorDto) => {
        if (faktor.defaultFaktor) {
          standardFaktor = faktor;
        }
      });
      return standardFaktor;
    });
    // function()s become actions
    function setHochrechnungsfaktoren(payload: Array<HochrechnungsfaktorDto>) {
      hochrechnungsfaktoren.value = payload;
    }
    return {
      getHochrechnungsfaktorenWithDefaultAtFirstPosition,
      getStandardHochrechnungsfaktor,
      setHochrechnungsfaktoren,
    };
  }
);
