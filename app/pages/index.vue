<template>
  <div class="max-w-4xl mx-auto p-6 space-y-6">
    <div class="bg-white dark:bg-gray-800 rounded-2xl p-6">
      <h3 class="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Check Availability
      </h3>

      <!-- Date + Check button -->
      <div class="flex flex-col sm:flex-row gap-3 mb-6">
        <DatePicker v-model="date" />

        <button
          @click="check"
          class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          Check
        </button>
      </div>

      <!-- Rooms List -->
      <div v-if="checked" class="space-y-4 mt-10">
        <RoomCard
          v-for="room in rooms"
          :key="room.id"
          :room="room"
          :date="date"
          :is-available="isAvailable(room)"
          mode="view"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoomsStore } from '~/stores/room'
import { useBookingsStore } from '~/stores/booking'
import { getTodayLocal } from '~/utils/date'
import RoomCard from '~/components/RoomCard.vue'
import DatePicker from '~/components/DatePicker.vue'

const date = ref(getTodayLocal())
const checked = ref(false)

const roomsStore = useRoomsStore()
const bookingsStore = useBookingsStore()
const rooms = computed(() => roomsStore.rooms)

function isAvailable(room: { id: string | number }) {
  const list = bookingsStore.bookingsForRoomOnDate(room.id, date.value)
  return list.length === 0
}

function check() {
  checked.value = true
}
</script>
