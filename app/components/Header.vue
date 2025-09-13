<template>
  <div class="bg-white dark:bg-gray-800 p-4 flex justify-between items-center">
    <NuxtLink to="/" class="px-3 py-1 text-white rounded-lg">
      <h2 class="text-xl font-bold text-gray-900 dark:text-gray-100">
        Mini Meeting Booking
      </h2>
    </NuxtLink>
    <div class="flex items-center space-x-2">
      <NuxtLink to="/rooms" class="px-3 py-1 bg-blue-600 text-white rounded-lg">
        Rooms
      </NuxtLink>
      <NuxtLink
        to="/bookings"
        class="px-3 py-1 border border-blue-600 text-blue-600 rounded-lg dark:border-blue-400 dark:text-blue-400"
      >
        My Bookings
      </NuxtLink>
    </div>
  </div>
</template>
