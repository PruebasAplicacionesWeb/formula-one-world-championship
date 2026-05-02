/**
 * @summary Racing store for managing Formula One driver state.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import { ref } from 'vue'
import { RacingApiService } from '../infrastructure/racing-api.service'
import { DriverAssembler } from '../infrastructure/driver.assembler'

export function useRacingStore() {
    const drivers = ref([])
    const loading = ref(false)
    const error = ref(null)

    const racingApiService = new RacingApiService()

    const fetchDrivers = async () => {
        loading.value = true
        error.value = null

        try {
            const response = await racingApiService.getDrivers()
            drivers.value = DriverAssembler.toEntitiesFromResponse(response.data)
        } catch (exception) {
            error.value = exception
        } finally {
            loading.value = false
        }
    }

    return {
        drivers,
        loading,
        error,
        fetchDrivers
    }
}