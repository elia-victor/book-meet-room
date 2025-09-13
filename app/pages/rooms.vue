<template>
  <div class="max-w-5xl mx-auto p-6 space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center bg-white dark:bg-gray-800 rounded-xl p-4">
      <h2 class="text-xl font-bold text-gray-900 dark:text-gray-100">Rooms</h2>
    </div>

    <div class="bg-white dark:bg-gray-800 rounded-xl p-4">
      <div class="mb-4">
        <DatePicker v-model="date" />
      </div>

      <RoomCard
        v-for="room in rooms"
        :key="room.id"
        :room="room"
        :date="date"
        :is-available="avail(room)"
        :bookings="bookingsForRoom(room)"
        mode="book"
        @book="openForm"
      />

      <BookingForm
        v-if="showForm"
        :room="selectedRoom"
        :date="date"
        @close="closeForm"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoomsStore } from '../stores/room.ts'
import { useBookingsStore } from '../stores/booking.ts'
import { getTodayLocal } from '~/utils/date'
import BookingForm from '~/components/BookingForm.vue'
import DatePicker from '~/components/DatePicker.vue'

const date = ref(getTodayLocal())
const roomsStore = useRoomsStore()
const bookingsStore = useBookingsStore()
const rooms = computed(() => roomsStore.rooms)

const showForm = ref(false)
const selectedRoom = ref(null)

function openForm(room) {
  selectedRoom.value = room
  showForm.value = true
}

function closeForm() {
  showForm.value = false
  selectedRoom.value = null
}

function bookingsForRoom(room) {
  if (!date.value) return []
  return bookingsStore.bookingsForRoomOnDate(room.id, date.value)
}
function avail(room) {
  return bookingsForRoom(room).length === 0
}
</script>
