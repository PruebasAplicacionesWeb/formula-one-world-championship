/**
 * @summary Racing API service for retrieving Formula One driver data from OpenF1 API.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import axios from 'axios'

const http = axios.create({
    baseURL: import.meta.env.VITE_OPENF1_API_URL
})

export class RacingApiService {
    getDrivers() {
        const sessionKey = import.meta.env.VITE_OPENF1_SESSION_KEY
        const meetingKey = import.meta.env.VITE_OPENF1_MEETING_KEY

        return http.get('/drivers', {
            params: {
                session_key: sessionKey,
                meeting_key: meetingKey
            }
        })
    }
}