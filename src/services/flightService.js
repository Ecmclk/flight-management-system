// src/services/flightService.js
import api from '@/axios'

export const getFlights = () => api.get('/flights')
export const getFlightsFilter = (filters = {}) => api.post('/flights/search', filters)
export const createFlight = (flightData) => api.post('/flights/manual', flightData)

export const getAircrafts = () => api.get('/api/v1/aircraftTypes')
export const getAirlines = () => api.get('/api/v1/airlines')
export const getStatuses = () => api.get('/api/v1/statuses')
export const getTravelPhase = () => api.get('/api/v1/travelPhase')
export const getFlightCategory = () => api.get('/api/v1/flightCategory')
export const getAirports = (query) => api.get(`/api/v1/airports?query=${query}`)

export default {
  getFlights,
  getFlightsFilter,
  createFlight,
  getAircrafts,
  getAirlines,
  getStatuses,
  getTravelPhase,
  getFlightCategory,
  getAirports
}
