<template>
  <verkehrsbeziehung-kreisverkehr-form
    v-if="zaehlung.kreisverkehr"
    v-model="zaehlung"
    :height="height"
  />
  <knotenverkehr-form
    v-else-if="
      zaehlung.zaehlart === Zaehlart.Fjs || zaehlung.zaehlart === Zaehlart.Qu
    "
    v-model:zaehlung="zaehlung"
    :height="height"
  />
  <querschnitt-je-strassenseite-form
    v-else-if="zaehlung.zaehlart === Zaehlart.Qjs"
    v-model:zaehlung="zaehlung"
    :height="height"
    :is-knoten-lage-form-valid="isKnotenLageFormValid"
  />
  <verkehrsbeziehung-kreuzung-form
    v-else
    v-model="zaehlung"
    :height="height"
  />
</template>

<script setup lang="ts">
import type Zaehlung from "@/types/zaehlung/Zaehlung";

import { Zaehlart } from "@/api/client";
import KnotenverkehrForm from "@/components/zaehlung/form/KnotenverkehrForm.vue";
import QuerschnittJeStrassenseiteForm from "@/components/zaehlung/form/QuerschnittJeStrassenseiteForm.vue";
import VerkehrsbeziehungKreisverkehrForm from "@/components/zaehlung/form/VerkehrsbeziehungKreisverkehrForm.vue";
import VerkehrsbeziehungKreuzungForm from "@/components/zaehlung/form/VerkehrsbeziehungKreuzungForm.vue";

interface Props {
  height: string;
  isKnotenLageFormValid: boolean;
}
defineProps<Props>();

const zaehlung = defineModel<Zaehlung>("zaehlung", {
  required: true,
});
</script>
