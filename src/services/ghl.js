import axios from 'axios'

const GHL_BASE_URL = 'https://services.leadconnectorhq.com'
const ACCESS_TOKEN = import.meta.env.VITE_GHL_TOKEN
export const ghlClient = axios.create({
  baseURL: GHL_BASE_URL,
  headers: {
    Origin: 'https://marketplace.gohighlevel.com',
    Authorization: `Bearer ${ACCESS_TOKEN}`,
    Version: '2021-07-28', // Obligatorio para API V2
    'Content-Type': 'application/json',
  },
})
export const ghlClientCalendar = axios.create({
  baseURL: GHL_BASE_URL,
  headers: {
    Origin: 'https://marketplace.gohighlevel.com',
    Authorization: `Bearer ${ACCESS_TOKEN}`,
    Version: '2021-04-15', // Obligatorio para API V2
    'Content-Type': 'application/json',
  },
})
