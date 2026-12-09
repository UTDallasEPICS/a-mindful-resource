// @vitest-environment nuxt
import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import HomePage from '../../app/pages/index.vue'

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

    expect(wrapper.get('h1').text()).toBe('Trust comes before therapy.')
  })
})
