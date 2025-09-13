<template>
  <div class="max-w-4xl mx-auto space-y-6">
    <div class="flex justify-between items-center bg-white dark:bg-gray-800 rounded-xl p-4">
      <h2 class="text-xl font-bold text-gray-900 dark:text-gray-100">My Bookings</h2>
    </div>

    <div class="bg-white dark:bg-gray-800 rounded-xl p-4">
      <div v-if="bookings.length === 0" class="text-sm text-gray-500 dark:text-gray-400 italic">
        No bookings yet.
      </div>

      <div
        v-for="b in bookings"
        :key="b.id"
        class="flex justify-between items-center border-b bg-white dark:bg-gray-700 shadow rounded-xl p-4 border-gray-200 dark:border-gray-700 py-3 last:border-0 mb-2"
      >
        <div>
          <div class="text-gray-900 dark:text-gray-100 font-medium">
            <strong>{{ roomName(b.roomId) }}</strong>
            <span class="text-sm text-gray-600 dark:text-gray-400">
              · {{ formatDateDMY(b.date) }} · {{ b.start }}–{{ b.end }}
            </span>
          </div>
          <div class="text-xs text-gray-500 dark:text-gray-400">
            Booked by: {{ b.name }}
          </div>
        </div>

        <button
          class="px-3 py-1.5 text-sm rounded-lg border border-red-600 text-red-600 
                 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          @click="cancel(b.id)"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoomsStore } from '~/stores/room.ts'
import { useBookingsStore } from '~/stores/booking.ts'
import { formatDateDMY } from '~/utils/date.ts'

const bookingsStore = useBookingsStore()
const roomsStore = useRoomsStore()

const bookings = computed(() => bookingsStore.bookings)
function roomName(id) {
  const r = roomsStore.rooms.find(x => x.id === id)
  return r ? r.name : id
}
function cancel(id) {
  bookingsStore.cancelBooking(id)
}
</script>
