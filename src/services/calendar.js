import { ghlClient, ghlClientCalendar } from './ghl'
const LOCATION_ID = import.meta.env.VITE_LOCATION_ID
import { useStore } from 'vuex'
import {slotsFree} from '../utils/index'

/**
 * GET: Consultar disponibilidad (Slots libres)
 * @param {string} calendarId - El ID que obtuviste en el Paso 5
 */
export const getAvailableSlots = async (
  calendarId,
  startDate,
  endDate,
  timezone = 'America/Santiago',
) => {
  try {
   /*  const response = await ghlClient.get(`/calendars/${calendarId}/free-slots`, {
      params: { startDate, endDate, timezone },
    }) */
    return slotsFree
  } catch (error) {
    console.error('Error al consultar agenda:', error)
    throw error
  }
}


/**
 * POST: Crear la cita (Booking)
 * Según tu imagen: utiliza /calendars/events/bookings
 */
export const createUser = async (userData) => {
  try {
    /*   const newUSer = { ...userData, locationId: LOCATION_ID } */

    // bookingData debe incluir: calendarId, startTime, email, firstName, lastName, etc.
    const response = await ghlClientCalendar.post('/contacts/', userData)
    return response.data.contactId
  } catch (error) {
    if (error.response) {
      const { status, data } = error.response

      if (status === 400) {
        updateUser(userData, data.meta.contactId)
        return data.meta.contactId
      }
    }

    // Si es un error de red o algo más, lanzamos el error genérico
    console.error('Error de conexión o servidor:', error.message)
    throw 'Error de comunicación con el servidor'
  }
}

export const updateUser = async (userData, contactId) => {
  try {
    let newUSer = {}
    Object.keys(userData).map((key) => {
      if (['gender', 'locationId'].includes(key)) return
      newUSer[key] = userData[key]
    })

    // bookingData debe incluir: calendarId, startTime, email, firstName, lastName, etc.
    const response = await ghlClientCalendar.put(`/contacts/${contactId}`, newUSer)
    return response.data
  } catch (error) {
    if (error.response) {
      const { status, data } = error.response

      if (status === 400) {
        return data.meta.contactId
      }
    }

    // Si es un error de red o algo más, lanzamos el error genérico
    console.error('Error de conexión o servidor:', error.message)
    throw 'Error de comunicación con el servidor'
  }
}

/**
 * POST: Crear la cita (Booking)
 * Según tu imagen: utiliza /calendars/events/bookings
 */
export const createBooking = async (bookingData) => {
  try {
    // bookingData debe incluir: calendarId, startTime, email, firstName, lastName, etc.
    const response = await ghlClientCalendar.post('/calendars/events/appointments', bookingData)
    return response.data
  } catch (error) {
    if (error.response) {
      const { status, data } = error.response

      if (status === 400 && data.message === 'The slot you have selected is no longer available.') {
        return { error: 'El horario seleccionado ya no está disponible. Por favor, elige otro.' }
      }
    }
    console.error('Error al agendar cita:', error)
    throw error
  }
}

/**
 * POST: Crear una Oportunidad manualmente
 * Útil si el workflow de GHL no la crea automáticamente
 */
export const createOpportunity = async (opportunityData) => {
  try {
    // Requiere pipelineId y pipelineStageId
    const response = await ghlClient.post('/opportunities/', opportunityData)
    return response.data
  } catch (error) {
    console.error('Error al crear oportunidad:', error)
    throw error
  }
}

// /**
//  * PATCH: Actualizar estado de una Oportunidad
//  */
// export const updateOpportunity = async (opportunityId, updateData) => {
//   try {
//     const response = await ghlClient.patch(`/opportunities/${opportunityId}`, updateData)
//     return response.data
//   } catch (error) {
//     console.error('Error al actualizar oportunidad:', error)
//     throw error
// //   }
// }
