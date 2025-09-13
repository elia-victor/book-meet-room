<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl shadow space-y-4">
    <h3 class="text-lg font-bold text-gray-900 dark:text-gray-100">
      Booking: {{ room.name }} — {{ formattedDate }}
    </h3>

    <div>
      <input
        v-model="name"
        placeholder="Your name"
        class="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
    </div>

    <div class="flex gap-3">
      <input
        type="time"
        v-model="start"
        class="flex-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
      <input
        type="time"
        v-model="end"
        class="flex-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
    </div>

    <div class="flex gap-3">
      <button
        class="flex-1 px-4 py-2 border border-red-300 dark:border-red-600 bg-red-100 dark:bg-red-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-colors"
        @click="$emit('close')"
      >
        Cancel
      </button>
      <button
        class="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
        @click="submit"
      >
        Confirm
      </button>
    </div>

    <div v-if="error" class="text-sm text-red-500 mt-2">
      {{ error }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useBookingsStore } from '../stores/booking.ts'

const props = defineProps<{ room: any; date: string }>()
const emit = defineEmits(['close'])

const name = ref('')
const start = ref('09:00')
const end = ref('10:00')
const error = ref<string | null>(null)

const formattedDate = computed(() => {
  const [year, month, day] = props.date.split('-')
  return `${day}/${month}/${year}`
})

const bookingsStore = useBookingsStore()

function submit() {
  error.value = null
  if (!name.value) {
    error.value = 'Please enter your name'
    return
  }
  if (!bookingsStore.canBook(props.room.id, props.date, start.value, end.value)) {
    error.value = 'Time conflicts with existing booking or invalid time range'
    return
  }
  bookingsStore.addBooking({
    roomId: props.room.id,
    date: props.date,
    start: start.value,
    end: end.value,
    name: name.value
  })
  emit('close')
}
</script>
