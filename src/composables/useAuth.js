import { ref } from 'vue'

const isAdmin = ref(localStorage.getItem('isAdmin') === 'true')

export function useAuth() {
  function login(email, password) {
    if (email === 'admin@blog.com' && password === 'admin') {
      localStorage.setItem('isAdmin', 'true')
      isAdmin.value = true
      return true
    }
    return false
  }

  function logout() {
    localStorage.removeItem('isAdmin')
    isAdmin.value = false
  }

  return { isAdmin, login, logout }
}
