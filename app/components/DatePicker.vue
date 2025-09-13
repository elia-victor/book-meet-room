<template>
  <input
    type="date"
    v-model="model"
    :min="minDate"
    class="appearance-none border border-gray-300 dark:border-gray-600
           bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
           rounded-lg px-4 py-2 flex-1 focus:ring-2 focus:ring-blue-500
           focus:outline-none"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getTodayLocal } from '@/utils/date.ts'

const props = defineProps<{
  modelValue: string
  min?: string
}>()

const emit = defineEmits(['update:modelValue'])

const minDate = computed(() => props.min || getTodayLocal())

const model = computed({
  get: () => props.modelValue || getTodayLocal(),
  set: (val: string) => emit('update:modelValue', val),
})
</script>
