/**
 * @summary Main application entry point.
 * @author u20241c998 - Jennifer Riveros Vera
 */

import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import Material from '@primevue/themes/material'

import 'primeicons/primeicons.css'
import './style.css'

import App from './App.vue'
import {i18n} from './i18n'

import {Button, Card,SelectButton,Toolbar} from "primevue";

const app = createApp(App)

app.use(PrimeVue, {
    theme: {
        preset: Material
    }
})

app.use(i18n)

app.component('pv-button', Button)
app.component('pv-card', Card)
app.component('pv-toolbar', Toolbar)
app.component('pv-select-button', SelectButton)

app.mount('#app')