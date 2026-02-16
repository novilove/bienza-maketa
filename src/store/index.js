import { createStore } from 'vuex'
import createPersistedState from 'vuex-persistedstate'

export default createStore({
  state: {
    user: {
      name: '',
      email: '',
      phone: '',
      rut: '',
      isAuthenticated: false,
      idContact: '',
    },
    services: {
      titleService: null,
      titleSpeciality: null,
      calendarId: null,
    },
    calendar: {
      time: '', // Ejemplo: "10:30"
      date: '', // Ejemplo: "2026-02-09"
    },
    toast: {
      show: false,
      message: '',
      type: 'success', // 'success' | 'error' | 'info'
    },
  },
  mutations: {
    // Actualiza datos del paciente
    SET_USER(state, payload) {
      state.user = { ...state.user, ...payload, isAuthenticated: !!payload.email }
    },
    SET_ID_CONTACT(state, id) {
      state.user.idContact = id
    },
    // Guarda el servicio seleccionado (ej. Masoterapia)
    SET_SERVICE(state, payload) {
      state.services = { ...state.services, ...payload }
    },
    // Guarda el slot elegido del calendario
    SET_CALENDAR(state, payload) {
      state.calendar = { ...state.calendar, ...payload }
    },
    // Limpia todo el proceso (útil al terminar el agendamiento)
    RESET_BOOKING(state) {
      state.services = { titleService: '', titleSpeciality: '', calendarId: '' }
      state.calendar = { time: null, date: null }
    },
    SHOW_TOAST(state, payload) {
      state.toast = { show: true, message: payload.message, type: payload.type || 'success' }
    },
    HIDE_TOAST(state) {
      state.toast.show = false
    },
  },
  actions: {
    updateUser({ commit }, data) {
      commit('SET_USER', data)
    },
    updateContactId({ commit }, id) {
      commit('SET_ID_CONTACT', id)
    },
    selectService({ commit }, data) {
      commit('SET_SERVICE', data)
    },
    selectDateTime({ commit }, data) {
      commit('SET_CALENDAR', data)
    },
    clearProcess({ commit }) {
      commit('RESET_BOOKING')
    },
    notify({ commit }, payload) {
      commit('SHOW_TOAST', payload)
      setTimeout(() => commit('HIDE_TOAST'), 4000) // Se oculta tras 4s
    },
  },
  getters: {
    getServices: (state) => state.services,
    getCalendar: (state) => state.calendar,
    getUser: (state) => state.user,
    // Getter para armar el objeto que pide la API de GHL
    getBookingPayload: (state) => ({
      calendarId: state.services.calendarId,
      startTime: `${state.calendar.date}T${state.calendar.time}:00-03:00`,
      email: state.user.email,
      firstName: state.user.firstName,
      lastName: state.user.lastName,
      phone: state.user.phone,
      rut: state.user.rut,
    }),
  },
  plugins: [
    createPersistedState({
      key: 'bienza_booking_data',
      paths: ['user', 'services', 'calendar'],
    }),
  ],
})
