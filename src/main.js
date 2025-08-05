import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { VueFire, VueFireAuth } from 'vuefire'
import { app as firebaseApp, auth } from './firebase'

import App from './App.vue'
import router from './router'

let app

auth.onAuthStateChanged(() => {
  if (!app) {
    app = createApp(App)

    app.use(createPinia())
    app.use(router)
    app.use(VueFire, {
      // make it available as `this.$firebaseApp`
      firebaseApp,
      modules: [
        // we will see other modules later on
        VueFireAuth(),
      ],
    })

    app.mount('#app')
  }
})