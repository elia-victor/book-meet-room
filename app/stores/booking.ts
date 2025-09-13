import { defineStore } from 'pinia'
import { useLocalStorage } from '@/utils/useLocalStorage'
import { v4 as uuidv4 } from 'uuid'

// Simple utility for detecting overlap
function isOverlap(aStart, aEnd, bStart, bEnd){
  return !(aEnd <= bStart || aStart >= bEnd)
}

export const useBookingsStore = defineStore('bookings', () => {
  const { data: bookings, save } = useLocalStorage('bookings', [])

  function bookingsForRoomOnDate(roomId, date) {
    const d = dateToKey(date)
    return bookings.value.filter(b => b.roomId === roomId && b.date === d)
  }

  function dateToKey(date){
    if(typeof date === 'string') return date
    return date.toISOString().slice(0,10)
  }

  function canBook(roomId, date, startTime, endTime){
    const d = dateToKey(date)
    const existing = bookings.value.filter(b => b.roomId === roomId && b.date === d)
    const s = timeToNumber(startTime)
    const e = timeToNumber(endTime)
    if(e <= s) return false
    for(const b of existing){
      if(isOverlap(s,e, timeToNumber(b.start), timeToNumber(b.end))) return false
    }
    return true
  }

  function timeToNumber(t){
    // t like "09:30" -> minutes since 00:00
    const [hh,mm] = t.split(':').map(Number)
    return hh*60 + (mm||0)
  }

  function addBooking({roomId, date, start, end, name}){
    if(!canBook(roomId, date, start, end)) throw new Error('Time conflict or invalid')
    const booking = { id: uuidv4(), roomId, date: dateToKey(date), start, end, name }
    bookings.value.push(booking)
    save()
    return booking
  }

  function cancelBooking(id){
    const idx = bookings.value.findIndex(b => b.id===id)
    if(idx===-1) return false
    bookings.value.splice(idx,1)
    save()
    return true
  }

  return { bookings, bookingsForRoomOnDate, canBook, addBooking, cancelBooking, save }
})
