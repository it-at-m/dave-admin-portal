<template>
  <v-expansion-panel>
    <v-expansion-panel-title>
      <div>
        <v-icon
          start
          icon="mdi-filter-outline"
        />
        Filtereinstellungen
      </div>
    </v-expansion-panel-title>
    <filter-messstelle-panel v-model="searchAndFilterOptions" />
  </v-expansion-panel>
</template>

<script lang="ts" setup>
import type { SearchAndFilterOptionsDto } from "@/api/client";

import FilterMessstellePanel from "@/components/search/filter/FilterMessstellePanel.vue";

const searchAndFilterOptions = defineModel<SearchAndFilterOptionsDto>({
  required: true,
});
</script>
