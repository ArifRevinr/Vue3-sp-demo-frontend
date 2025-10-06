import { createApp } from 'vue'
import App from './App.vue'
import VueFlatPickr from 'vue-flatpickr-component'
import VTooltip from 'v-tooltip'
import VueSweetalert2 from 'vue-sweetalert2'
import { createBootstrap } from 'bootstrap-vue-next'
import vSelect from 'vue-select'
import helperMixin from './helper_mixin.js'

// CSS
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue-next/dist/bootstrap-vue-next.css'
import 'sweetalert2/dist/sweetalert2.min.css'
import 'vue-select/dist/vue-select.css'

const app = createApp(App)

// Plugins
app.use(VueSweetalert2)
app.use(VueFlatPickr)
app.use(VTooltip)
app.use(createBootstrap())
app.mixin(helperMixin)

// Global components
app.component('v-select', vSelect)

// Mount normal app
app.mount('#app')
