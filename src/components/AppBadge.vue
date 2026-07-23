<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium tracking-tight border transition-colors',
      category === 'Consumable'
        ? 'bg-amber-50/80 text-amber-700 border-amber-200/80'
        : 'bg-indigo-50/80 text-indigo-700 border-indigo-200/80',
    ]"
  >
    <span
      :class="[
        'w-1.5 h-1.5 rounded-full',
        category === 'Consumable' ? 'bg-amber-500' : 'bg-indigo-500',
      ]"
    />
    {{ category === 'Consumable' ? 'Consumable' : 'Non-Consumable' }}
  </span>
</template>

<script setup lang="ts">
import type { Category } from '../types/asset.types';

defineProps<{ category: Category }>();
</script>
