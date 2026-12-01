import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import App from './App.vue'
import InfrastructurePricing from './InfrastructurePricing.vue'

afterEach(() => {
  document.body.innerHTML = ''
  vi.restoreAllMocks()
})

describe('Nirvana complete environment preview', () => {
  it('explores resources and distinguishes published infrastructure from proposed services', async () => {
    const wrapper = mount(App)
    await wrapper.get('#resource-queues').trigger('click')
    expect(wrapper.get('#resource-queues').attributes('aria-pressed')).toBe('true')
    expect(wrapper.get('#resource-sandboxes').attributes('aria-pressed')).toBe('false')
    expect(wrapper.get('#resource-detail').text()).toContain('delivery semantics')
    expect(wrapper.get('#resource-detail a').attributes('href')).toBe('#services')
    await wrapper.get('#resource-storage').trigger('click')
    expect(wrapper.get('#resource-detail').text()).toContain('S3-compatible')
    expect(wrapper.get('#resource-detail a').attributes('href')).toBe('https://nirvanalabs.io/product/storage')
  })

  it('switches database ownership without implying managed backups or API inventory for agent databases', async () => {
    const wrapper = mount(App)
    expect(wrapper.get('.mode-content').text()).toContain('Nirvana database API')
    await wrapper.get('.mode-tabs button:last-child').trigger('click')
    expect(wrapper.get('.mode-content').text()).toContain('kubectl')
    expect(wrapper.get('.mode-content').text()).toContain('Your Kubernetes cluster only')
    expect(wrapper.get('.mode-content').text()).toContain('Not covered by managed-service guarantees')
    await wrapper.get('.mode-tabs button:first-child').trigger('click')
    expect(wrapper.get('.mode-title').text()).toBe('You ask. Nirvana manages.')
  })

  it('navigates the proposed workflow while retaining approval and replay boundaries', async () => {
    const wrapper = mount(App)
    await wrapper.get('.workflow-tabs button:last-child').trigger('click')
    expect(wrapper.get('.workflow-detail').text()).toContain('Review a repair in a PR before approved deployment')
    expect(wrapper.get('.workflow-output').text()).toContain('object-stored release record')
    await wrapper.get('.workflow-tabs button:first-child').trigger('click')
    expect(wrapper.get('.workflow-detail').text()).toContain('You set the expected outcomes')
  })

  it('closes mobile navigation and routes the main CTA to a keyboard-operable resource', async () => {
    const wrapper = mount(App, { attachTo: document.body })
    const scroll = vi.fn()
    wrapper.get('#environment').element.scrollIntoView = scroll
    await wrapper.get('.mobile-toggle').trigger('click')
    expect(wrapper.get('.mobile-toggle').attributes('aria-expanded')).toBe('true')
    await wrapper.get('#mobile-nav a').trigger('click')
    expect(wrapper.find('#mobile-nav').exists()).toBe(false)
    await wrapper.get('.hero-cta').trigger('click')
    expect(scroll).toHaveBeenCalled()
    expect(document.activeElement.id).toBe('resource-sandboxes')
    wrapper.unmount()
  })
})

describe('Published infrastructure calculator', () => {
  it('updates resource costs from selections, without multiplying traffic by hours', async () => {
    const wrapper = mount(InfrastructurePricing)
    await wrapper.get('#estimate-hours').setValue(1)
    await wrapper.get('#estimate-block').setValue(0)
    await wrapper.get('#estimate-object').setValue(0)
    await wrapper.get('input[type="checkbox"]').setValue(false)
    await wrapper.get('#estimate-egress').setValue(100)
    expect(wrapper.get('[data-testid="estimate"]').text()).toBe('$2.13')
    await wrapper.get('#estimate-hours').setValue(8)
    expect(wrapper.get('[data-testid="estimate"]').text()).toBe('$3.02')
    await wrapper.get('#estimate-block').setValue(1000)
    await wrapper.get('#estimate-object').setValue(1000)
    await wrapper.get('#estimate-ip').setValue(1)
    expect(wrapper.get('[data-testid="estimate"]').text()).toBe('$5.14')
  })

  it('keeps size and pricing valid when moving a large standard machine to another family', async () => {
    const wrapper = mount(InfrastructurePricing)
    await wrapper.get('#estimate-shape').setValue(192)
    await wrapper.get('.family-tabs button:first-child').trigger('click')
    expect(wrapper.get('#estimate-shape').element.value).toBe('96')
    expect(wrapper.get('#estimate-shape').text()).toContain('96 vCPU / 192 GB')
    await wrapper.get('.catalog-toggle').trigger('click')
    expect(wrapper.findAll('tbody tr')).toHaveLength(8)
    expect(wrapper.get('tbody tr:last-child').text()).toContain('$2.304')
    expect(wrapper.get('[data-testid="estimate"]').text()).toBe('$1,705.90')
  })
})
