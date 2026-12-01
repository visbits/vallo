// Published Nirvana list rates, reviewed 2026-11-30. New managed services are not priced here.
export const rates = { cpu: 0.016, memory: 0.004, storage: 0.00013, egress: 0.02, vpcMonthly: 5, ipv4: 0.004 }
export const families = [
  { id: 'highcpu', name: 'High CPU', ratio: 2, description: 'Builds, encoding, and compute-bound workers.', sizes: [2, 4, 8, 16, 32, 48, 64, 96] },
  { id: 'standard', name: 'General purpose', ratio: 4, description: 'Application servers, APIs, and everyday stacks.', sizes: [2, 4, 8, 16, 32, 48, 64, 96, 128, 192] },
  { id: 'highmem', name: 'High memory', ratio: 8, description: 'Caches, analytics, and memory-heavy workloads.', sizes: [2, 4, 8, 16, 32, 48, 64, 96] },
]
export const shapes = families.flatMap(family => family.sizes.map(cpu => ({
  id: `n1-${family.id}-${cpu}`, family: family.id, cpu, ram: cpu * family.ratio,
  network: cpu <= 4 ? 0.5 : cpu <= 32 ? 1 : 2,
  hourly: cpu * rates.cpu + cpu * family.ratio * rates.memory,
})))

export function estimateInfrastructure({ shape, hours, block, object, egress, vpc, ipv4 }) {
  const compute = shape.hourly * hours
  const blockStorage = block * rates.storage * hours
  const objectStorage = object * rates.storage * hours
  // Traffic is a usage quantity, not an hourly allocation. Do not multiply it by runtime.
  const network = egress * rates.egress + (vpc ? rates.vpcMonthly / 730 * hours : 0) + ipv4 * rates.ipv4 * hours
  return { compute, blockStorage, objectStorage, network, total: compute + blockStorage + objectStorage + network }
}
