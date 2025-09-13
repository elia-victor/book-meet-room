import { ref } from 'vue'

export function useLocalStorage(key: any, initial :any) {
  const stored = typeof window !== 'undefined' ? localStorage.getItem(key) : null
  const data = ref(stored ? JSON.parse(stored) : initial)
  function save() { localStorage.setItem(key, JSON.stringify(data.value)) }
  return { data, save }
}