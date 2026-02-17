import Vue from 'vue';
import Vuex from 'vuex';
import { InertiaApp } from '@inertiajs/inertia-vue';
import { InertiaForm } from 'laravel-jetstream';
import PortalVue from 'portal-vue';
import { userStore } from './store/UserStore/user';
import '@fullcalendar/core/main.css';
import '@fullcalendar/daygrid/main.css';
import '@fullcalendar/timegrid/main.css';




Vue.mixin({ methods: { route } });
Vue.use(InertiaApp);
Vue.use(InertiaForm);
Vue.use(PortalVue);
Vue.use(Vuex);
// app.js
const store = new Vuex.Store({
    modules: {
        user: userStore
    }
});
const app = document.getElementById('app');
const initialPage = JSON.parse(app.dataset.page);
new Vue({
    store,
    render: h => h(InertiaApp, {
        props: {
            initialPage,
           resolveComponent: name => import(`./Pages/${name}.vue`).then(module => module.default)


        }
    }),
    mounted() {
      

        const rol = initialPage.props?.auth?.rol || null;

        if (rol) {
            this.$store.commit('user/setRol', rol);
        }
    }
}).$mount(app);

