# Nirvana Labs replacement website preview

A Vue 3 / Tailwind 4 redesign exploring **"A sandbox is a start. Not a
stack."** It brings Nirvana's current cloud foundations together with the
proposed complete-environment direction developed in the Vallo specifications.

This remains the `visbits/vallo` repository, not the production Nirvana website
repository. On November 30, 2026, the user explicitly authorized publishing
this redesign to `vallo.io` on `compute.cin1` through the existing Vallo
pipeline. Publication verification is recorded in `docs/WEBSITE.md`.
The preview is published at [vallo.io](https://vallo.io). No changes to
`nirvanalabs.io` are included.

## Run locally

Requires Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

The development server binds to loopback.

```sh
npm test
npm run build
npm run preview
```

The build is emitted to `dist/`. No environment variables, credentials,
backend, or external font requests are required.

## Core experience

- Nirvana's official SVG logo, black/purple/mint palette, and editorial layout.
- Interactive project VPC containing sandboxes, VMs, optional Kubernetes,
  databases, queues, and storage.
- Two database paths: API-managed with backups and dedicated resources, or
  agent-operated through kubectl in the customer's cluster, outside the
  database API inventory.
- KubeBlocks queue direction, without invented engines or delivery guarantees.
- Prepare, compose, build/test, and review/repeat workflow exploration.
- Block/object storage, prepared seeds, and pinned release records.
- All 26 published N1 shapes across three families.
- Infrastructure calculator using Nirvana's published compute, storage, VPC,
  public IPv4, and egress rates; no invented managed-service prices.
- Mobile navigation, keyboard-operable controls, native FAQ disclosures,
  reduced-motion support, and real links to Nirvana's existing core resources.

`src/App.vue` owns the page, `InfrastructurePricing.vue` owns the catalog and
calculator, `infrastructure.js` holds published shapes/rates and calculation
logic, and `nirvana.css` contains the current Tailwind theme and layout.

The earlier `SeedFleet.vue`, `BlueprintDemo.vue`, and `style.css` are retained
as historical prototype components, not mounted by the replacement homepage.

## Data, assets, and scope

Core product content, rates, and branding were reviewed against the rendered
pages of [nirvanalabs.io](https://nirvanalabs.io/) on November 30, 2026.
The official logo/icon are in `public/brand/`, sourced from the
[brand kit](https://nirvanalabs.io/brand-kit). A system-font fallback is used;
the commercial Neue Plak font was not redistributed.

Published infrastructure claims are attributed to Nirvana, not independently
benchmarked here. The new blueprint workflow and KubeBlocks service policies
are explicitly product direction. Database/queue engines, operational
guarantees, and service pricing are not inferred from KubeBlocks support alone.

The source inventory, approval, and acceptance criteria are in
[docs/WEBSITE.md](docs/WEBSITE.md). The platform design remains a draft in
[docs/PROTOTYPE.md](docs/PROTOTYPE.md). No campaign, use-case, case-study, or
blog landing pages are rebuilt. Existing company and legal pages are linked.
Local customer research is not a website asset and must not be published.

## Preview boundary

Interactive controls are browser-only. They do not provision infrastructure,
contact a model, create PRs, submit information, or charge a payment method.
External links navigate to Nirvana's existing services. The page is marked
`noindex, nofollow` while it is a replacement preview.

Software replay does not restore historical database contents, process
memory, or external side effects. A persistent workspace is not a guarantee of
full-machine recovery. Shared project connectivity does not grant credentials
or administration.

## Container and existing delivery pipeline

```sh
docker build -t vallo:local .
docker run --rm --read-only --cap-drop=ALL \
  --security-opt=no-new-privileges --tmpfs /tmp:rw,noexec,nosuid,size=32m \
  -p 127.0.0.1:8080:8080 vallo:local
```

The non-root Nginx container serves the static site and `/healthz`; `/tmp` is
the only writable runtime path. The image and pipeline names remain unchanged.

The existing publish workflow validates pull requests and publishes main
builds to `ghcr.io/visbits/vallo:latest` and a `sha-<commit>` tag. Builds run
component tests before producing the site. GitOps image tracking and automatic
Argo reconciliation are scoped to Vallo at `vallo.io`; pruning and self-healing
remain disabled. Do not push the Nirvana preview into that pipeline without
explicit publication authorization. Pause image tracking before an approved
manual rollback so it cannot overwrite a known-good digest.
