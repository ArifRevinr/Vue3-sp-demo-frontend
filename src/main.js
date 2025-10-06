import { defineCustomElement } from 'vue'
import SamsPayUni from '../components/SamsPayUni.vue'

import VueFlatPickr from 'vue-flatpickr-component'
import VTooltip from 'v-tooltip'
import VueSweetalert2 from 'vue-sweetalert2'
import { createBootstrap } from 'bootstrap-vue-next'
import vClickOutside from 'v-click-outside'
import vSelect from 'vue-select'
import helperMixin from './helper_mixin.js'

import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue-next/dist/bootstrap-vue-next.css'
import 'sweetalert2/dist/sweetalert2.min.css'
import 'vue-select/dist/vue-select.css'

// ------------------- Custom Element Plugins -------------------
SamsPayUni.plugins = [
  [VueSweetalert2],
  [VueFlatPickr],
  [VTooltip],
  [createBootstrap()],
  [vClickOutside]
]
SamsPayUni.globalComponents = { 'v-select': vSelect }
SamsPayUni.globalMixins = [helperMixin]

// ------------------- Define Web Component -------------------
const CustomElement = defineCustomElement(SamsPayUni)
customElements.define('sams-pay-uni', CustomElement)
