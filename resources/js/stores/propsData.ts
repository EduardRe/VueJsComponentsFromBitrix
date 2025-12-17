import { defineStore } from 'pinia'

export const usePropsDataStore = defineStore('propsData', {
    state: () => ({
        props: {} as Record<string, any>,
    }),

    actions: {
        setProps(payload: Record<string, any>) {
            this.props = { ...this.props, ...payload }
        },
        clear() {
            this.props = {}
        },
    },

    getters: {
        get: (state) => (key: string) => state.props[key],
    },
})