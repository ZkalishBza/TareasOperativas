import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)


export const userStore = {
    namespaced: true,
    state: { rol: null },
    getters: { getRole: state => state.rol },
    mutations: { setRol(state, rol) { state.rol = rol } },
    actions: { initRol({ commit }, rol) { commit('setRol', rol) } }
};




