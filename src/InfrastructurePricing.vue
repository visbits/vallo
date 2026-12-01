<script setup>
import { computed, ref } from 'vue'
import { ArrowUpRight, ChevronDown } from '@lucide/vue'
import { families, shapes, estimateInfrastructure } from './infrastructure'

const familyId = ref('standard')
const cpu = ref(4)
const hours = ref(730)
const block = ref(100)
const object = ref(100)
const egress = ref(0)
const vpc = ref(true)
const ipv4 = ref(0)
const expanded = ref(false)
const family = computed(() => families.find(item => item.id === familyId.value))
const catalog = computed(() => shapes.filter(item => item.family === familyId.value))
const shape = computed(() => catalog.value.find(item => item.cpu === cpu.value))
const estimate = computed(() => estimateInfrastructure({
  shape: shape.value, hours: hours.value, block: block.value, object: object.value,
  egress: egress.value, vpc: vpc.value, ipv4: ipv4.value,
}))
const money = value => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

function chooseFamily(id) {
  familyId.value = id
  // Large standard shapes have no highcpu/highmem equivalent; choose a valid size.
  if (!family.value.sizes.includes(cpu.value)) cpu.value = family.value.sizes.at(-1)
}
</script>

<template>
  <section id="compute" class="section shell">
    <div class="section-head">
      <div><p class="eyebrow">04 / THE RIGHT AMOUNT OF MACHINE</p><h2>Small experiments.<br><span>Serious workloads.</span></h2></div>
      <p>High-clock AMD EPYC 9354P compute. Three memory ratios, one infrastructure foundation. Choose a shape, not a compromise.</p>
    </div>
    <div class="family-tabs" role="group" aria-label="Compute family">
      <button v-for="item in families" :key="item.id" :aria-pressed="familyId === item.id" @click="chooseFamily(item.id)">
        <span>{{ item.name }}</span><small>{{ item.ratio }} GB / vCPU</small>
      </button>
    </div>
    <div class="catalog-heading"><p>{{ family.description }}</p><span>Published N1 shapes / USD</span></div>
    <div class="table-scroll" tabindex="0" role="region" aria-label="N1 instance catalog">
      <table>
        <thead><tr><th>INSTANCE</th><th>vCPU</th><th>MEMORY</th><th>NETWORK</th><th>PER HOUR</th></tr></thead>
        <tbody><tr v-for="item in expanded ? catalog : catalog.slice(0, 4)" :key="item.id">
          <th scope="row">{{ item.id }}</th><td>{{ item.cpu }}</td><td>{{ item.ram }} GB</td><td>{{ item.network }} Gbps</td><td>${{ item.hourly.toFixed(3) }}</td>
        </tr></tbody>
      </table>
    </div>
    <button class="catalog-toggle" :aria-expanded="expanded" @click="expanded = !expanded">{{ expanded ? 'Show fewer shapes' : `View all ${catalog.length} shapes` }}<ChevronDown :size="15" :class="{ rotated: expanded }" /></button>

    <div id="pricing" class="pricing-area">
      <div class="pricing-copy">
        <p class="eyebrow">PUBLISHED INFRASTRUCTURE RATES</p><h2>Know what<br>you’re building on.</h2>
        <p>Compute, memory, and storage billed by usage. No separate IOPS charge. Transfers between Nirvana IPs are free.</p>
        <dl class="rate-list">
          <div><dt>vCPU</dt><dd>$0.016 <span>/ hour</span></dd></div>
          <div><dt>Memory</dt><dd>$0.004 <span>/ GB-hour</span></dd></div>
          <div><dt>Block &amp; object storage</dt><dd>$0.00013 <span>/ GB-hour</span></dd></div>
          <div><dt>External egress</dt><dd>$0.02 <span>/ GB</span></dd></div>
          <div><dt>Project VPC</dt><dd>$5 <span>/ month</span></dd></div>
          <div><dt>Public IPv4</dt><dd>$0.004 <span>/ address-hour</span></dd></div>
        </dl>
        <a class="text-link" href="https://nirvanalabs.io/pricing">Full rate card &amp; commitment options <ArrowUpRight :size="15" /></a>
        <p class="fine">Source: Nirvana’s published rates, reviewed November 30, 2026. A month is 730 hours. Annual commitments discount eligible resources; this calculator uses on-demand rates.</p>
      </div>
      <div class="calculator" aria-label="Infrastructure cost calculator">
        <div class="calculator-top"><span>BUILD AN ESTIMATE</span><span class="pill">INFRASTRUCTURE ONLY</span></div>
        <div class="form-pair">
          <label for="estimate-shape">Compute shape<select id="estimate-shape" v-model.number="cpu"><option v-for="item in catalog" :key="item.id" :value="item.cpu">{{ item.cpu }} vCPU / {{ item.ram }} GB</option></select></label>
          <label for="estimate-hours">Runtime<select id="estimate-hours" v-model.number="hours"><option :value="1">1 hour</option><option :value="8">8 hours</option><option :value="24">24 hours</option><option :value="730">730 hours / month</option></select></label>
        </div>
        <div class="form-pair">
          <label for="estimate-block">Block storage<select id="estimate-block" v-model.number="block"><option v-for="size in [0, 100, 500, 1000, 5000]" :key="size" :value="size">{{ size.toLocaleString() }} GB</option></select></label>
          <label for="estimate-object">Object storage<select id="estimate-object" v-model.number="object"><option v-for="size in [0, 100, 500, 1000, 5000]" :key="size" :value="size">{{ size.toLocaleString() }} GB</option></select></label>
        </div>
        <div class="form-pair">
          <label for="estimate-egress">External transfer<select id="estimate-egress" v-model.number="egress"><option v-for="size in [0, 100, 500, 1000]" :key="size" :value="size">{{ size.toLocaleString() }} GB total</option></select></label>
          <label for="estimate-ip">Public IPv4<select id="estimate-ip" v-model.number="ipv4"><option v-for="count in [0, 1, 2]" :key="count" :value="count">{{ count }} {{ count === 1 ? 'address' : 'addresses' }}</option></select></label>
        </div>
        <label class="checkbox-label"><input v-model="vpc" type="checkbox"> Include one project VPC</label>
        <dl class="estimate-lines">
          <div><dt>Compute</dt><dd>{{ money(estimate.compute) }}</dd></div>
          <div><dt>Block storage</dt><dd>{{ money(estimate.blockStorage) }}</dd></div>
          <div><dt>Object storage</dt><dd>{{ money(estimate.objectStorage) }}</dd></div>
          <div><dt>Network &amp; transfer</dt><dd>{{ money(estimate.network) }}</dd></div>
        </dl>
        <div class="estimate-total"><div><span>Estimated usage</span><small>{{ hours }} {{ hours === 1 ? 'hour' : 'hours' }} / USD</small></div><output aria-live="polite" data-testid="estimate">{{ money(estimate.total) }}</output></div>
        <p class="fine">Selected infrastructure only. Not a quote for a complete environment. Excludes additional cluster nodes, database/queue management, backups, support, and taxes. No resources are created.</p>
      </div>
    </div>
  </section>
</template>
