<template>
  <div class="min-h-screen rec-bg flex items-center justify-center">
    <div class="rec-card p-8 shadow-lg max-w-2xl w-full">
      <h1 id="uitgevoerde-title" class="text-2xl font-bold rec-text mb-6">
        Uitgevoerde Inspecties
      </h1>

      <!-- Error melding -->
      <p v-if="store.error" class="text-red-600 font-semibold mb-4" role="alert">
        {{ store.error }}
      </p>

      <ul v-else-if="uitgevoerde.length" class="space-y-4">
        <li
          v-for="item in uitgevoerde"
          :key="item.id"
          class="rec-card p-4"
        >
          <div class="flex items-center justify-between">
            <div>
              <strong :id="`uitgevoerde-${item.id}-title`" class="rec-text">{{ item.title }}</strong><br />
              <span :id="`uitgevoerde-${item.id}-body`" class="text-sm text-gray-600">{{ item.body }}</span>
            </div>
            <router-link
              :to="`/inspectie/${item.id}`"
              class="rec-btn px-3 py-1 text-sm rounded"
              :aria-labelledby="`uitgevoerde-${item.id}-title`"
            >
              Bekijk details
            </router-link>
          </div>
        </li>
      </ul>

      <p v-else class="text-gray-500 italic">Geen uitgevoerde inspecties...</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useInspectionStore } from '../stores/inspectionStore'

const store = useInspectionStore()
onMounted(() => { store.loadInspections() })

const uitgevoerde = computed(() =>
  store.inspections.filter(i => i.done)
)
</script>
