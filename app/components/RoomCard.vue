<template>
  <div class="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 mb-4">
    <div :class="[
      'flex justify-between items-start',
      mode === 'book' ? 'border-b border-gray-200 dark:border-gray-700 pb-4' : ''
    ]">
      <div>
        <div class="font-semibold text-gray-900 dark:text-gray-100">
          {{ room.name }}
          <span class="text-sm text-gray-500 dark:text-gray-400">
            · {{ room.location }} · {{ room.capacity }} pax
          </span>
        </div>
        <div class="text-sm text-gray-900 dark:text-gray-100">
          Status:
          <span
            :class="isAvailable ? 'text-green-600 font-medium' : 'text-red-600 font-medium'"
          >
            {{ isAvailable ? 'Available' : 'Booked' }}
          </span>
        </div>
      </div>

      <div v-if="mode === 'view'">
        <NuxtLink
          :to="`/rooms?date=${date}`"
          class="px-4 py-1.5 border border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors"
        >
          View
        </NuxtLink>
      </div>
      <div v-else>
        <button
          class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
          @click="$emit('book', room)"
        >
          Book
        </button>
      </div>
    </div>

    <div v-if="mode === 'book'" class="mt-3">
      <h4 class="text-sm font-medium text-gray-700 dark:text-gray-300">
        Bookings on {{ formatDateDMY(date) }}:
      </h4>
      <ul class="mt-1 space-y-1 text-sm text-gray-600 dark:text-gray-400">
        <li v-for="b in bookings" :key="b.id">
          {{ b.start }} — {{ b.end }} · {{ b.name }}
        </li>
        <li v-if="bookings.length === 0" class="italic">
          No bookings
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatDateDMY } from '~/utils/date.ts'

interface Room {
  id: string | number
  name: string
  location: string
  capacity: number
}
interface Booking {
  id: string | number
  start: string
  end: string
  name: string
}

defineProps<{
  room: Room
  date: string
  isAvailable: boolean
  mode?: 'view' | 'book'
  bookings?: Booking[]
}>()

defineEmits<{
  (e: 'book', room: Room): void
}>()
</script>
