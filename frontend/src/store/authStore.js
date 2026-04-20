import { create } from 'zustand'

const getStoredUser = () => {
  try {
    const u = localStorage.getItem('qm_user')
    return u ? JSON.parse(u) : null
  } catch { return null }
}

export const useAuthStore = create((set) => ({
  user: getStoredUser(),
  token: localStorage.getItem('qm_token'),

  login: (authResponse) => {
    localStorage.setItem('qm_token', authResponse.token)
    localStorage.setItem('qm_user', JSON.stringify(authResponse))
    set({ user: authResponse, token: authResponse.token })
  },

  logout: () => {
    localStorage.removeItem('qm_token')
    localStorage.removeItem('qm_user')
    set({ user: null, token: null })
  },

  updateUser: (data) => {
    const updated = { ...getStoredUser(), ...data }
    localStorage.setItem('qm_user', JSON.stringify(updated))
    set({ user: updated })
  },
}))
