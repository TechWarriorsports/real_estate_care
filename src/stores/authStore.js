// src/stores/authStore.js
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isLoggedIn: false,
    is2FAVerified: false,
    error: ''   // ✅ error state toegevoegd
  }),
  actions: {
    login(username, password) {
      this.error = ''
      // ✅ hardcode 1 geldige user
      if (username === 'test' && password === '1234') {
        this.isLoggedIn = true
        return true
      } else {
        this.error = 'Gebruikersnaam of wachtwoord klopt niet'
        return false
      }
    },
    verify2FA(code) {
      this.error = ''
      if (code === '1111') {   // ✅ vaste testcode
        this.is2FAVerified = true
        return true
      } else {
        this.error = 'Ongeldige 2FA-code'
        return false
      }
    },
    logout() {
      this.isLoggedIn = false
      this.is2FAVerified = false
      this.error = ''
    }
  }
})
