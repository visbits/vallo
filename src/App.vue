<script setup>
import { computed, ref } from 'vue'
import { ArrowDown, ArrowRight, ArrowUpRight, Box, Check, ChevronDown, Code2, Cpu, Database, GitBranch, HardDrive, Layers3, Menu, Network, Package, Radio, RotateCcw, ShipWheel, Terminal, Workflow, X } from '@lucide/vue'
import InfrastructurePricing from './InfrastructurePricing.vue'

const menuOpen = ref(false)
const selectedResource = ref('sandboxes')
const databaseMode = ref('managed')
const stage = ref(0)
const resources = [
  { id: 'sandboxes', name: 'Agent sandboxes', label: 'EXECUTE', icon: Terminal, line: 'A clean start. Or a place to pick up.', description: 'Run untrusted code in ephemeral sandboxes, or keep working files on persistent /workspace storage backed by ABS. Keep the agent’s files without tying them to one worker.', chips: ['Ephemeral or persistent', 'OpenSandbox-compatible API', 'Six native SDKs'], source: '/product/compute/agent-sandboxes' },
  { id: 'vms', name: 'Virtual machines', label: 'COMPUTE', icon: Cpu, line: 'The machine that fits the work.', description: 'High-clock AMD EPYC compute for builds, render workers, application servers, and long-running coordinators. Pick CPU-optimized, general-purpose, or memory-optimized N1 shapes.', chips: ['AMD EPYC 9354P', '3.25–3.8 GHz', 'Up to 192 vCPU / 768 GB'], source: '/product/compute' },
  { id: 'kubernetes', name: 'Kubernetes', label: 'ORCHESTRATE', icon: ShipWheel, line: 'Real dependencies. Not stand-ins.', description: 'Nirvana Kubernetes Service runs on the same compute, storage, and networking. Add the cluster your stack needs, with managed control plane operations and customizable worker pools.', chips: ['Standard Kubernetes', 'Managed control plane', 'No management-layer fee'], source: '/product/orchestration' },
  { id: 'databases', name: 'Databases', label: 'PERSIST', icon: Database, line: 'Your data. The right level of control.', description: 'The new service direction adds KubeBlocks-backed databases: managed through the Nirvana API with backups and dedicated resources, or operated by agents through kubectl in your Kubernetes cluster.', chips: ['API-managed', 'Agent-operated', 'Service direction'], target: 'services' },
  { id: 'queues', name: 'Queues', label: 'COORDINATE', icon: Workflow, line: 'Give the work somewhere to go.', description: 'KubeBlocks-backed queues connect producers and workers for asynchronous application jobs and agent tasks. Engine selection, provisioning interfaces, delivery semantics, and recovery policies are still being defined.', chips: ['Asynchronous jobs', 'Worker coordination', 'Service direction'], target: 'services' },
  { id: 'storage', name: 'Storage', label: 'KEEP', icon: HardDrive, line: 'Working data. Shared artifacts.', description: 'Accelerated Block Storage for database files and active working data. NVMe-backed, S3-compatible object storage for uploads, datasets, outputs, and the release records that make an environment repeatable.', chips: ['Persistent block volumes', 'S3-compatible objects', 'One infrastructure foundation'], source: '/product/storage' },
]
const resource = computed(() => resources.find(item => item.id === selectedResource.value))
const stages = [
  { title: 'Prepare', text: 'Bring your repos. Bring your agent.', detail: 'An agent inspects the code in a sandbox, reuses your deployment assets, and helps define a blueprint. You set the expected outcomes; the platform does not guess what success means.', output: 'Reviewable blueprint + versioned seed' },
  { title: 'Compose', text: 'Put the whole stack on one network.', detail: 'Allocate the machines, optional Kubernetes, databases, queues, and storage the stack needs inside its project VPC. Reuse a prepared starting point instead of reinstalling every dependency.', output: 'Connected environment + pinned dependencies' },
  { title: 'Build & test', text: 'Make the change. See what happens.', detail: 'A deterministic controller executes the accepted configuration and tests. Agents can inspect evidence and propose fixes; failed tests stay visible rather than being silently rewritten.', output: 'Test results + runtime evidence + preview' },
  { title: 'Review & repeat', text: 'Keep the change. Keep the formula.', detail: 'Review a repair in a PR before approved deployment. Store exact commits, image digests, deployment definitions, and seed versions in a release record that can be replayed later.', output: 'Reviewable PR + object-stored release record' },
]
const faqs = [
  { q: 'Is this a sandbox platform or a cloud?', a: 'The complete environment is the point. Nirvana’s published cloud provides compute, sandboxes, networking, storage, and managed Kubernetes. This replacement preview brings those foundations together with the proposed blueprint workflow and KubeBlocks-backed database and queue direction.' },
  { q: 'What shares the project network?', a: 'In the proposed environment model, each project has a private VPC shared by its branches and environments. Sandboxes, VMs, Kubernetes, and database or queue endpoints communicate privately. Other projects remain separate. Private connectivity does not grant database credentials or Kubernetes administration.' },
  { q: 'Do I need Kubernetes to use a sandbox or VM?', a: 'No customer-facing Kubernetes cluster is required for every workload. Add one when you need to compose an application stack or let agents operate services through kubectl. Provider-side infrastructure can still use Kubernetes without giving you a cluster to administer.' },
  { q: 'How do the database options differ?', a: 'API-managed databases appear in Nirvana’s database API, with backups and dedicated resources as part of the proposed service. Agent-operated databases are created through kubectl inside your optional Kubernetes cluster and do not appear in that database API. Managed backup guarantees do not automatically apply to the agent-operated path.' },
  { q: 'Which queue engines and guarantees are included?', a: 'Queues are part of the KubeBlocks-backed service direction. Supported engines, provisioning interfaces, delivery semantics, persistence, and recovery policies are not yet specified here. This preview does not promise exactly-once delivery or a particular managed queue offering.' },
  { q: 'Does replay bring back my database and agent memory?', a: 'No. A blueprint replays the software and infrastructure formula. Restoring database contents requires an explicit backup and recovery workflow, with migration compatibility checks. Persistent workspace files, full filesystem snapshots, and process-memory recovery are separate capabilities.' },
  { q: 'Does Nirvana host the model too?', a: 'The currently published infrastructure is CPU-based, not managed GPU or LLM inference. Agents reach their chosen model provider. Nirvana supplies the environment around the model: compute, storage, connectivity, and application dependencies.' },
  { q: 'Is this page provisioning infrastructure?', a: 'No. This is a replacement website preview. The environment explorer, workflow, and calculator run only in your browser. Documentation, console, and contact links lead to Nirvana’s existing external services; no provisioning, signup, or payment happens on this page.' },
]
function explore() {
  menuOpen.value = false
  document.getElementById('environment')?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  document.getElementById('resource-sandboxes')?.focus({ preventScroll: true })
}
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" href="#main" aria-label="Nirvana Labs home"><img src="/brand/nirvana-logo.svg" alt="Nirvana Labs" width="176" height="35"></a>
      <nav class="desktop-nav" aria-label="Main navigation"><a href="#environment">Platform</a><a href="#workflow">How it works</a><a href="#pricing">Pricing</a><a href="https://docs.nirvanalabs.io/">Developers <ArrowUpRight :size="12" /></a></nav>
      <div class="header-actions"><a class="login" href="https://dashboard.nirvanalabs.io">Sign in</a><a class="button button-small" href="https://nirvanalabs.io/contact">Talk to us <ArrowUpRight :size="14" /></a></div>
      <button class="mobile-toggle" :aria-expanded="menuOpen" aria-controls="mobile-nav" :aria-label="menuOpen ? 'Close navigation' : 'Open navigation'" @click="menuOpen = !menuOpen"><X v-if="menuOpen" :size="23" /><Menu v-else :size="23" /></button>
    </div>
    <nav v-if="menuOpen" id="mobile-nav" class="mobile-nav shell" aria-label="Mobile navigation"><a v-for="link in [['Platform', 'environment'], ['Workflow', 'workflow'], ['Compute', 'compute'], ['Pricing', 'pricing']]" :key="link[1]" :href="`#${link[1]}`" @click="menuOpen = false">{{ link[0] }}</a><a href="https://docs.nirvanalabs.io/">Documentation <ArrowUpRight :size="14" /></a></nav>
  </header>
  <main id="main">
    <div class="preview-banner"><span class="status-dot"></span> NEW DIRECTION / Website preview <span>Existing cloud foundations. Proposed complete-environment workflow.</span></div>
    <section class="hero shell">
      <div class="hero-copy"><p class="eyebrow">THE CLOUD AROUND YOUR AGENT</p><h1>A sandbox<br>is a start.<br><span>Not a stack.</span></h1><div class="hero-bottom"><span class="short-rule"></span><p>From a place to run code<br>to a place to build everything.</p></div></div>
      <div class="hero-aside">
        <div class="sandbox-glyph" aria-hidden="true"><Terminal :size="32" :stroke-width="1.2" /><span></span><span></span><span></span></div>
        <p class="hero-statement">Your agent needs more<br>than an empty machine.</p>
        <p>Give it compute, a private network, real databases, queues, and Kubernetes. Keep the tools, data, and deployment knowledge together.</p>
        <button class="button hero-cta" @click="explore">Explore the whole environment <ArrowDown :size="16" /></button>
        <a href="#workflow" class="text-link">See how it comes together <ArrowRight :size="14" /></a>
      </div>
      <div class="hero-index" aria-hidden="true"><span>01 / PREPARE</span><span>02 / CONNECT</span><span>03 / BUILD</span><span>04 / REPEAT</span></div>
    </section>

    <section class="foundation-strip shell" aria-label="Published Nirvana infrastructure">
      <div><span class="mini-label">BUILT ON NIRVANA’S CLOUD</span><p>Real infrastructure.<br>Not another wrapper.</p></div>
      <div><strong>3.8<span>GHz</span></strong><small>AMD EPYC peak boost</small></div><div><strong>20K</strong><small>ABS baseline IOPS</small></div><div><strong>S3</strong><small>Compatible object storage</small></div><div><strong>NKS</strong><small>Managed Kubernetes</small></div>
    </section>

    <section id="environment" class="environment-section">
      <div class="shell">
        <div class="section-head"><div><p class="eyebrow">01 / EVERYTHING AROUND THE AGENT</p><h2>One project.<br><span>A complete environment.</span></h2></div><p>Not a collection of disconnected services. A private space where your agents, applications, and data can work together.</p></div>
        <div class="vpc-boundary">
          <div class="vpc-heading"><div><Network :size="17" /><strong>YOUR PROJECT VPC</strong></div><span>SHARED BY YOUR ENVIRONMENTS &amp; BRANCHES</span></div>
          <div class="resource-grid" role="group" aria-label="Explore environment resources">
            <button v-for="(item, index) in resources" :id="`resource-${item.id}`" :key="item.id" :aria-pressed="selectedResource === item.id" aria-controls="resource-detail" class="resource-card" @click="selectedResource = item.id">
              <span class="resource-top"><component :is="item.icon" :size="24" :stroke-width="1.4" /><span>0{{ index + 1 }}</span></span><strong>{{ item.name }}</strong><span class="resource-label">{{ item.label }} <ArrowUpRight :size="15" /></span>
            </button>
          </div>
          <div class="vpc-connection"><span></span><Network :size="15" /><p>One private IP space. Direct connections between your resources.</p><span></span></div>
          <div class="vpc-footer"><span><GitBranch :size="13" /> feature/checkout</span><span><GitBranch :size="13" /> integration</span><small>Illustrative project topology</small></div>
        </div>
        <div id="resource-detail" class="resource-detail" aria-live="polite">
          <div><p class="mini-label">{{ resource.label }}</p><h3>{{ resource.line }}</h3></div>
          <div><p>{{ resource.description }}</p><div class="detail-tags"><span v-for="chip in resource.chips" :key="chip">{{ chip }}</span></div>
            <a v-if="resource.source" class="text-link" :href="`https://nirvanalabs.io${resource.source}`">Current product details <ArrowUpRight :size="14" /></a>
            <a v-else class="text-link" :href="`#${resource.target}`">Explore the service direction <ArrowDown :size="14" /></a>
          </div>
        </div>
        <p class="section-note">Proposed project composition. Other projects remain isolated. Network reachability does not grant service credentials or administration.</p>
      </div>
    </section>

    <section id="services" class="section shell">
      <div class="section-head"><div><p class="eyebrow">02 / STATE, SERVICES, AND THE WORK BETWEEN THEM</p><h2>A database for the data.<br><span>A queue for the work.</span></h2></div><p>Build against real dependencies. KubeBlocks is the foundation for the database and queue services in this new direction.</p></div>
      <div class="services-grid">
        <article class="database-panel">
          <div class="panel-heading"><Database :size="25" :stroke-width="1.4" /><span class="pill">DATABASES / SERVICE DIRECTION</span></div>
          <h3>Choose who’s in control.</h3>
          <div class="mode-tabs" role="group" aria-label="Database management mode"><button :aria-pressed="databaseMode === 'managed'" @click="databaseMode = 'managed'">Manage it for me</button><button :aria-pressed="databaseMode === 'agent'" @click="databaseMode = 'agent'">Let my agent operate</button></div>
          <div class="mode-content" aria-live="polite">
            <template v-if="databaseMode === 'managed'"><p class="mode-title">You ask. Nirvana manages.</p><p>Create through the Nirvana API, with dedicated database resources and backups. A managed dependency your applications can connect to privately.</p><dl><div><dt>Control interface</dt><dd>Nirvana API</dd></div><div><dt>Resource inventory</dt><dd>Nirvana database API</dd></div><div><dt>Backups &amp; resources</dt><dd>Managed capability; policies to be defined</dd></div></dl></template>
            <template v-else><p class="mode-title">Your cluster. Your agent.</p><p>Use kubectl to create and operate KubeBlocks databases inside your optional Kubernetes cluster. Let the agent shape the dependencies it needs.</p><dl><div><dt>Control interface</dt><dd>kubectl</dd></div><div><dt>Resource inventory</dt><dd>Your Kubernetes cluster only</dd></div><div><dt>Backup responsibility</dt><dd>Not covered by managed-service guarantees</dd></div></dl><p class="mode-caveat">These databases do not appear in Nirvana’s database API.</p></template>
          </div>
        </article>
        <article class="queue-panel">
          <div class="panel-heading"><Workflow :size="25" :stroke-width="1.4" /><span class="pill">QUEUES / SERVICE DIRECTION</span></div>
          <h3>Work doesn’t have<br>to happen all at once.</h3><p>Connect producers and workers. Dispatch agent tasks, background jobs, and application events through KubeBlocks-backed queues.</p>
          <div class="queue-diagram" aria-label="Illustrative producer to queue to worker flow"><span><Code2 :size="19" />App / agent</span><ArrowRight :size="16" /><span class="queue-center"><Layers3 :size="23" />Queue</span><ArrowRight :size="16" /><span><Cpu :size="19" />Workers</span></div>
          <div class="queue-uses"><span><Check :size="14" /> Asynchronous application jobs</span><span><Check :size="14" /> Agent task coordination</span><span><Check :size="14" /> Producer / worker separation</span></div>
          <p class="fine">Supported engines, interfaces, delivery guarantees, persistence, and recovery policies are being defined. No particular queue engine is promised here.</p>
        </article>
      </div>
      <p class="section-note">Database resource guarantees, backup schedules, retention, restore objectives, and service pricing remain to be defined.</p>
    </section>

    <section id="workflow" class="workflow-section section">
      <div class="shell">
        <div class="section-head"><div><p class="eyebrow">03 / THE SETUP IS ONLY THE BEGINNING</p><h2>Build. Test. Learn.<br><span>Keep the formula.</span></h2></div><p>A prepared environment gets the agent started. A versioned blueprint makes the next run repeatable.</p></div>
        <div class="workflow-tabs" role="group" aria-label="Explore the proposed workflow"><button v-for="(item, index) in stages" :key="item.title" :aria-pressed="stage === index" @click="stage = index"><span>0{{ index + 1 }}</span><strong>{{ item.title }}</strong><ArrowUpRight :size="16" /></button></div>
        <div class="workflow-detail" aria-live="polite"><div><p class="mini-label">PROPOSED WORKFLOW / 0{{ stage + 1 }}</p><h3>{{ stages[stage].text }}</h3><p>{{ stages[stage].detail }}</p><div class="workflow-output"><Check :size="16" /><span>{{ stages[stage].output }}</span></div></div><div class="release-card"><div><Package :size="18" /><span>RELEASE / checkout.r42</span><span class="pill">EXAMPLE</span></div><dl><dt>Source</dt><dd>Exact Git commits</dd><dt>Images</dt><dd>Version + immutable digest</dd><dt>Environment</dt><dd>Seed + deployment definitions</dd><dt>Evidence</dt><dd>Tests + logs + outcome</dd></dl><div class="release-bottom"><Box :size="15" /> Saved in object storage <RotateCcw :size="14" /></div></div></div>
        <div class="workflow-boundary"><span><GitBranch :size="16" /> Branch → environment → agent edits → tests → PR → approved deployment</span><p>Agents author and repair. The controller executes accepted plans. Software replay is not database or process-memory recovery.</p></div>
      </div>
    </section>

    <section id="storage" class="section shell storage-section">
      <div class="section-head"><div><p class="eyebrow">THE FOUNDATION / STORAGE</p><h2>Keep the data moving.<br><span>Keep the knowledge.</span></h2></div><p>Working data on block volumes. Shared files and release artifacts in object storage. The right persistence for each job.</p></div>
      <div class="storage-grid"><article><div class="panel-heading"><HardDrive :size="25" /><span class="mini-label">ACCELERATED BLOCK STORAGE</span></div><h3>For the data<br>you work on.</h3><p>Persistent volumes for databases, checkpoints, frame caches, and I/O-intensive work. Storage that outlives its compute.</p><div class="storage-metrics"><div><strong>20,000</strong><span>baseline IOPS</span></div><div><strong>600K</strong><span>up to burst IOPS</span></div><div><strong>1.6<span>GB/s</span></strong><span>up to write throughput</span></div></div><a class="text-link" href="https://nirvanalabs.io/product/storage">Block storage specifications <ArrowUpRight :size="14" /></a><p class="fine">Published specifications; performance depends on workload and configuration. Not independently benchmarked in this preview.</p></article><article><div class="panel-heading"><Box :size="25" /><span class="mini-label">S3-COMPATIBLE OBJECT STORAGE</span></div><h3>For the things<br>you want to keep.</h3><p>NVMe-backed buckets for datasets, uploads, build artifacts, and outputs. Use the S3 clients you already know.</p><div class="object-visual"><span><Package :size="15" /> artifacts/</span><span><Database :size="15" /> datasets/</span><span><GitBranch :size="15" /> blueprints/ <small>proposed workflow</small></span></div><div class="region-tags"><span>us-sva-2 / Silicon Valley</span><span>us-wdc-1 / Washington, D.C.</span></div><a class="text-link" href="https://nirvanalabs.io/product/storage">Object storage &amp; region details <ArrowUpRight :size="14" /></a></article></div>
      <div class="seed-note"><GitBranch :size="23" /><div><h3>Prepare once. Start from something useful.</h3><p>The blueprint direction adds versioned seeds with tools, dependencies, and starting data. Independent copy-on-write layers keep experiments separate; imports, I/O, and application startup still take time.</p></div><span class="pill">PRODUCT DIRECTION</span></div>
    </section>

    <InfrastructurePricing />

    <section id="developers" class="developer-section section shell">
      <div><p class="eyebrow">YOUR TOOLS / YOUR WAY IN</p><h2>Bring your agent.<br><span>Keep your workflow.</span></h2><p>Start with the API, your existing infrastructure code, or the tools your agent already uses. You don’t need a new orchestration religion.</p><div class="developer-links"><a href="https://docs.nirvanalabs.io/">Documentation <ArrowUpRight :size="14" /></a><a href="https://github.com/nirvana-labs">SDKs &amp; source <ArrowUpRight :size="14" /></a><a href="https://github.com/nirvana-labs/nirvana-cli">CLI <ArrowUpRight :size="14" /></a><a href="https://registry.terraform.io/providers/nirvana-labs/nirvana/latest">Terraform <ArrowUpRight :size="14" /></a><a href="https://www.npmjs.com/package/@nirvana-labs/nirvana-mcp">MCP <ArrowUpRight :size="14" /></a></div></div>
      <aside class="developer-note"><Terminal :size="27" :stroke-width="1.3" /><h3>Infrastructure your agent<br>can actually operate.</h3><p>Nirvana publishes API, CLI, Terraform, and SDK interfaces. Keep permissions scoped to the resources and project the agent needs.</p><div><Network :size="16" /><span>Private VPCs &amp; firewall rules</span></div><div><ShipWheel :size="16" /><span>Standard Kubernetes interfaces</span></div><div><Radio :size="16" /><span>Model provider stays your choice</span></div><a class="text-link" href="https://nirvanalabs.io/security">Security &amp; compliance <ArrowUpRight :size="14" /></a></aside>
    </section>
    <section id="faq" class="faq-section section shell"><div><p class="eyebrow">A FEW PRACTICAL QUESTIONS</p><h2>Less guessing.<br><span>More building.</span></h2></div><div class="faq-list"><details v-for="faq in faqs" :key="faq.q"><summary>{{ faq.q }}<ChevronDown :size="17" /></summary><p>{{ faq.a }}</p></details></div></section>
    <section class="final-cta shell"><p class="eyebrow">MORE THAN A MACHINE</p><h2>Give your agent<br><span>the whole stack.</span></h2><div><a class="button" href="https://nirvanalabs.io/contact">Build with Nirvana <ArrowUpRight :size="16" /></a><a class="text-link" href="https://docs.nirvanalabs.io/">Explore the existing cloud <ArrowRight :size="15" /></a></div><p class="fine">Talk to us about the complete-environment direction. This preview does not provision resources.</p></section>
  </main>
  <footer class="shell footer"><div><a class="brand" href="#main"><img src="/brand/nirvana-logo.svg" alt="Nirvana Labs" width="176" height="35"></a><p>The cloud around your agent.<br>Built from the metal up.</p><small>Replacement website preview / {{ new Date().getFullYear() }}</small></div><div><strong>PLATFORM</strong><a href="#environment">Environment</a><a href="#services">Databases &amp; queues</a><a href="#storage">Storage</a><a href="#compute">Compute</a></div><div><strong>BUILD</strong><a href="https://docs.nirvanalabs.io/">Documentation</a><a href="https://nirvanalabs.io/pricing">Current pricing</a><a href="https://nirvanalabs.io/benchmark-results">Benchmarks</a><a href="https://status.nirvanalabs.io/">Service status</a></div><div><strong>NIRVANA LABS</strong><a href="https://nirvanalabs.io/about">About</a><a href="https://nirvanalabs.io/contact">Contact</a><a href="https://nirvanalabs.io/security">Security</a><a href="https://nirvanalabs.io/terms">Terms</a><a href="https://nirvanalabs.io/privacy">Privacy</a><a href="https://nirvanalabs.io/dpa">Data processing</a><a href="https://nirvanalabs.io/sla">SLA</a></div></footer>
</template>
