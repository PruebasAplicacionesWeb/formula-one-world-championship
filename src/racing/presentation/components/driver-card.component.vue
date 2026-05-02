<script>
/**
 * @summary Driver card component for displaying Formula One driver information.
 * @author u20241c998 - Jennifer Riveros Vera
 */

export default {
  name: 'driver-card',

  props: {
    driver: {
      type: Object,
      required: true
    }
  },

  data() {
    return {
      placeholderImage: 'https://placehold.co/600x400?text=F1+Driver'
    }
  },

  computed: {
    driverImageUrl() {
      return this.driver.headshotUrl || this.placeholderImage
    },

    teamColorStyle() {
      return {
        backgroundColor: `#${this.driver.teamColour || '999999'}`
      }
    }
  },

  methods: {
    handleImageError(event) {
      event.target.src = this.placeholderImage
    },

    openFormulaOneProfile() {
      window.open(this.driver.formulaOneUrl, '_blank', 'noopener,noreferrer')
    }
  }
}
</script>

<template>
  <pv-card class="driver-card" :aria-label="driver.fullName">
    <template #header>
      <img
          class="driver-card__image"
          :src="driverImageUrl"
          :alt="$t('driver.imageAlt')"
          @error="handleImageError"
      >
    </template>

    <template #title>
      <section class="driver-card__title">
        <span>{{ driver.fullName }}</span>
        <!--<span class="driver-card__number">#{{ driver.driverNumber }}</span>-->
      </section>
    </template>

    <template #subtitle>
      <section class="driver-card__team">
        <!-- <span class="driver-card__team-color" :style="teamColorStyle"></span>-->
        <span>{{ driver.teamName }}</span>
      </section>
    </template>

    <template #content>
      <section class="driver-card__content" aria-label="Driver details">
        <p><strong>{{ $t('driver.broadcastName') }}:</strong> {{ driver.broadcastName }}</p>
        <p><strong>{{ $t('driver.countryCode') }}:</strong> {{ driver.countryCode }}</p>
        <p><strong>{{ $t('driver.firstName') }}:</strong> {{ driver.firstName }}</p>
        <p><strong>{{ $t('driver.lastName') }}:</strong> {{ driver.lastName }}</p>
        <p><strong>{{ $t('driver.teamColour') }}:</strong> #{{ driver.teamColour }}</p>
        <p><strong>{{ $t('driver.nameAcronym') }}:</strong> {{ driver.nameAcronym }}</p>
      </section>
    </template>

    <template #footer>
      <pv-button
          class="driver-card__button"
          :label="$t('driver.viewOnFormulaOne')"
          icon="pi pi-external-link"
          aria-label="View driver profile on Formula One website"
          @click="openFormulaOneProfile"
      />
    </template>
  </pv-card>
</template>

<style scoped>
.driver-card {
  height: 100%;
  overflow: hidden;
}

.driver-card__image {
  width: 100%;
  height: 240px;
  object-fit: cover;
  background-color: #1f1f1f;
}

.driver-card__title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.driver-card__number {
  font-weight: 700;
  color: #ff1e1e;
}

.driver-card__team {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.driver-card__team-color {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: inline-block;
}

.driver-card__content {
  display: grid;
  gap: 0.35rem;
}

.driver-card__content p {
  margin: 0;
  font-size: 0.95rem;
}

.driver-card__button {
  width: 100%;
}
</style>