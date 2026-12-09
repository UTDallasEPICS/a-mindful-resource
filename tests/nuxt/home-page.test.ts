// @vitest-environment nuxt
import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import HomePage from '../../app/pages/home.vue'

describe('home page', () => {
  it('renders the home page instead of throwing a 404', async () => {
    const wrapper = await mountSuspended(HomePage, {
      global: {
        stubs: {
          NuxtImg: true,
          NuxtLink: true,
          UButton: true,
          UIcon: true,
        },
      },
    })

    expect(wrapper.get('h1').text()).toContain('Trust first.')
  })
})
