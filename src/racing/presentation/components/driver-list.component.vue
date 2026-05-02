<script>
/**
 * @summary Driver list component for displaying Formula One drivers.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import DriverCard from './driver-card.component.vue'
import { useRacingStore } from '../../application/racing.store'

export default {
  name: 'driver-list',

  components: {
    DriverCard
  },

  setup() {
    const {
      drivers,
      loading,
      error,
      fetchDrivers
    } = useRacingStore()

    return {
      drivers,
      loading,
      error,
      fetchDrivers
    }
  },

  mounted() {
    this.fetchDrivers()
  }
}
</script>

<template>
  <section class="driver-list" aria-label="Formula One drivers list">
    <p v-if="loading" class="driver-list__state">
      {{ $t('states.loading') }}
    </p>

    <p v-else-if="error" class="driver-list__state driver-list__state--error">
      {{ $t('states.error') }}
    </p>

    <p v-else-if="drivers.length === 0" class="driver-list__state">
      {{ $t('states.empty') }}
    </p>

    <section v-else class="driver-list__grid" aria-label="Driver cards">
      <driver-card
          v-for="driver in drivers"
          :key="driver.driverNumber"
          :driver="driver"
      />
    </section>
  </section>
</template>

<style scoped>
.driver-list {
  margin-top: 2rem;
}

.driver-list__state {
  padding: 1rem;
  text-align: center;
  color: #d0d0d0;
}

.driver-list__state--error {
  color: #ff6b6b;
}

.driver-list__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
</style>