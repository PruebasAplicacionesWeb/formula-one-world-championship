<script>
/**
 * @summary Root application component.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import Layout from './public/presentation/layout.component.vue'
import DriverList from './racing/presentation/components/driver-list.component.vue'

export default {
  name: 'App',

  components: {
    Layout,
    DriverList
  }
}
</script>

<template>
  <layout>
    <section class="home" aria-label="F1 Drivers home view">
      <h1>{{ $t('app.title') }}</h1>
      <p>{{ $t('app.subtitle') }}</p>

      <driver-list />
    </section>
  </layout>
</template>

<style scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
}

.home h1 {
  margin-bottom: 0.5rem;
  font-size: 2.5rem;
}

.home p {
  color: #d0d0d0;
  font-size: 1.1rem;
}
</style>