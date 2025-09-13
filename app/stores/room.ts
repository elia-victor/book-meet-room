import { defineStore } from 'pinia'
import { useLocalStorage } from '@/utils/useLocalStorage'

export const useRoomsStore = defineStore('rooms', () => {
  const { data: rooms, save } = useLocalStorage('rooms', [
    { id: 'r1', name: 'Alpha', capacity: 6, location: '1st Floor' },
    { id: 'r2', name: 'Beta', capacity: 10, location: '2nd Floor' },
    { id: 'r3', name: 'Gamma', capacity: 4, location: '3rd Floor' }
  ])

  function addRoom(room: any) { rooms.value.push(room); save() }

  return { rooms, addRoom, save }
})