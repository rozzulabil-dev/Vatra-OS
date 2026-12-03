<!-- markdownlint-disable MD033 MD041 -->
<h1 align="left">VatraOS</h1>

<div align="center">
  <img src="docs/assets/vatra-logo.png" alt="VatraOS by Vantara Infrastructure Technology" width="260" />
</div>

<hr>

<div align="center">
  <a href="https://techsolutionnusantara.my.id" target="_blank"><img alt="Vantara Infrastructure Technology" src="https://img.shields.io/badge/Vantara_Infrastructure_Technology-Official_Website-2563eb?style=for-the-badge&logo=googlechrome&logoColor=white"/></a>
  <a href="https://cloud.techsolutionnusantara.my.id" target="_blank"><img alt="VatraCloud SaaS" src="https://img.shields.io/badge/VatraCloud-Fleet_Controller-0ea5e9?style=for-the-badge&logo=cloudflare&logoColor=white"/></a>
  <a href="#3-iso-downloads--hardware-profiles"><img alt="VatraOS ISO v4.0.0" src="https://img.shields.io/badge/ISO_v4.0.0-322.39_MiB-16a34a?style=for-the-badge&logo=linux&logoColor=white"/></a>
</div>

<div align="center">
  <img alt="VatraCore v4.0.0-rc1" src="https://img.shields.io/badge/VatraCore-v4.0.0--rc1-2563eb?style=flat-square"/>
  <img alt="VAPA v5.0.0-alpha.3" src="https://img.shields.io/badge/VAPA-v5.0.0--alpha.3_(36%2F36_PASS)-7c3aed?style=flat-square"/>
  <img alt="Repeatability" src="https://img.shields.io/badge/Repeatability-6%2F6_PASS_(100%25)-10b981?style=flat-square"/>
  <img alt="72h Soak" src="https://img.shields.io/badge/72h_Soak_(v2.1)-0_Restarts-0d9488?style=flat-square"/>
  <img alt="Signed OTA" src="https://img.shields.io/badge/OTA-Ed25519_Signed-16a34a?style=flat-square"/>
  <img alt="Firewall" src="https://img.shields.io/badge/nftables-Default_Deny_G3--G10-4f46e5?style=flat-square"/>
  <img alt="API Security" src="https://img.shields.io/badge/API-TLS_:8443_Hardened-334155?style=flat-square"/>
</div>

<br>

<div align="center">
  <b><a href="docs/QUALIFICATION_v4.0.0.md">v4.0.0 Qualification</a> · <a href="docs/RELEASE_NOTES_v4.0.0.md">v4.0.0 Notes</a> · <a href="docs/v500/VAPA_ARCHITECTURE_SPEC.md">VAPA v5.0 Spec</a> · <a href="docs/v500/QUALIFICATION_v5.0.0-alpha.md">v5.0-alpha Qualification</a> · <a href="docs/RELEASE_NOTES_v5.0.0-alpha.md">v5.0.0-alpha.3 Notes</a></b>
</div>

---

## 1. Introduction

**VatraOS** is an independent, Debian-based Linux Network Operating System built for **ISPs, Managed Service Providers (MSPs), and Multi-Site Enterprises** by **[Vantara Infrastructure Technology](https://techsolutionnusantara.my.id)**. It unifies an FRRouting 10.3 control plane, `nftables` default-deny firewall, an ownership-aware Netlink self-healing engine, a fast multi-window desktop client (**VatraControl**), and a zero-public-IP cloud fleet controller (**VatraCloud**).

> **NOTE:** For production ISP eBGP deployments, enable `routing/bgp.ispHardening = true` (`RFC 8212` `bgp ebgp-requires-policy`, role-based `maximum-prefix`, and bogon/RPKI anti-route-leak policies) and run `GET /api/v1/bgp/isp-audit`.

<div align="center">
  <img src="docs/assets/vatraos-qualification-chart.svg" alt="VatraOS v3.3.0 Qualification Summary" width="85%" />
</div>

---

## 2. Architecture Summary

**Control Plane & Self-Healing (`router-os/`)**
- **FRRouting 10.3 + Linux 6.12:** Native `bgpd`, `ospfd`, `bfdd`, `ldpd`, and `frr-rpki-rtrlib` (`-M rpki`), plus `keepalived` + `conntrackd` for stateful active-standby HA, `vxlan` / `mpls_router` overlays, and `Suricata` IDS/IPS hooks.
- **Kernel Reconciler & Safe Mode:** Netlink observer (`ip monitor link address route`) with `750ms` debounce, 5-failure circuit breaker, and `.pending-tx.json` commit-confirm rollback; live-verified to restore deleted routes in **`< 4s`**.

**VatraControl MDI & VatraCloud Fleet (`public/` & `vatra-cloud/`)**
- **VatraControl (`v3.3.0`):** Lightweight multi-window MDI client supporting live REST (`:8443` TLS), streaming `ping`/`traceroute`, interactive `Vatra-CLI`, and MNDP discovery.
- **VatraCloud SaaS:** Multi-tenant **Free vs Business (`CTN-ORG-XXXXXX`)** workspaces, 5-role org RBAC, append-only `audit.jsonl`, and **Cloud Router Identity** (`cloud.techsolutionnusantara.my.id/[CODE]`) over NAT-traversing `RelayHub`.

---

## 2B. VatraCore v4.0 & Vatra Adaptive Packet Architecture (VAPA v5.0)

### VatraCore v4.0.0 (`v4.0.0-rc1`)
- **Atomic `TransactionEngine`:** Candidate isolation, semantic diff, `commit-confirm` auto-rollback, `txLock`, `Idempotency-Key`, and server-derived actor attribution.
- **Zero-Bypass RBAC & Audit:** `priv 15/10/0` enforced across `/api/v1/*`, `/rest/*`, and **VatraCloud Relay** (`v4_read` / `v4_write`), with `security-audit.jsonl` and `security.auth_denied` webhooks.
- **Ed25519 Signed OTA & Encrypted Backup:** Fail-closed Ed25519 manifest verification (`scripts/sign-ota-release.mjs`), VatraCloud `/updates/*` hosting, interrupted-upgrade boot recovery, and AES-256-GCM encrypted config backup/restore.
- **Observability:** Prometheus `/api/v1/metrics`, read-only `LiveKernelReader` (FIB, qdisc stats, XDP/netdev counters, FRR BGP/BFD peers), and capability-aware panels in **VatraControl**.

### Vatra Adaptive Packet Architecture (VAPA — VatraCore v5.0)
Rather than forcing all traffic through a single rigid path, **VAPA** separates the **Control/Decision Plane** (`routerd`) from the **Kernel/eBPF Data Plane** and routes each flow to the safest, fastest eligible profile:

```mermaid
flowchart LR
    RX["NIC RX / RSS / IRQ"] --> ADM["Flow Admission Controller"]
    ADM -->|"Eligible simple flow"| FP["Fast Path"]
    ADM -->|"Latency sensitive"| LLQ["Low Latency Queue (AQM/L4S)"]
    ADM -->|"PPPoE / Policy"| SVC["Service Path"]
    ADM -->|"Complex / Unverified"| SLOW["Kernel Slow Path"]
    FP --> TX["TX Scheduler / NIC TX"]
    LLQ --> TX
    SVC --> TX
    SLOW --> TX
```

| Phase | Module | Deliverable |
| :--- | :--- | :--- |
| **Phase 0–1** | `router-os/lib/vapa-kernel-tuner.mjs` | Per-core `/proc/stat`, IRQ skew detection, NUMA/PCIe inspection, atomic IRQ affinity tuning |
| **Phase 2** | `router-os/lib/vapa-engine.mjs` | Flow Admission Controller (5 profiles) & Shadow Congestion Controller with hysteresis + auto-rollback |
| **Phase 3** | `router-os/lib/vapa-queue-engine.mjs` | `cake_mq`, `mq` + `fq_codel` + L4S (`ce_threshold 1ms`), HTB subscriber fairness, Jain's index |
| **Phase 4** | `router-os/lib/vapa-xdp-engine.mjs` | Selective eBPF/XDP (`PERCPU_ARRAY` + `DEVMAP` `bpf_redirect_map`) with `nftables netdev` fallback |
| **Phase 5** | `router-os/lib/vapa-vpp-backend.mjs` | Experimental VPP/DPDK eligibility probe, `startup.conf` generator, and benchmark comparator |

<div align="center">
  <img src="docs/assets/vapa-v5-repeatability-chart.svg" alt="VAPA v5.0.0-alpha.3 Repeatability Run 2 Chart" width="88%" />
</div>

> **VAPA v5.0.0-alpha.3 Lab Verification:** `36/36` automated V5 tests (including fault-injection) + `6/6 PASS (100%)` live VM-to-VM closed-loop repeatability (`-92.75%` to `-99.22%` loaded delay reduction, `0` idle/1-stream false positives). Bare-metal 10G–40G & `24h/72h` soak remain open for `v5.0.0-beta.1` ([Qualification Report](docs/v500/QUALIFICATION_v5.0.0-alpha.md)).

---

## 3. ISO Downloads & Supported Hardware Profiles

### Bootable SquashFS ISO Releases

| Version | Image File | Size | SHA-256 | Status |
| :--- | :--- | :--- | :--- | :--- |
| **v5.1.0 (Latest Stable)** | `vatraos-v5.1.0-amd64.iso` | `322.40 MiB` (`338,057,216 B`) | `1cdf4a0ddd38c75e35beb3ea9c08037810cf6a15eb2a5e5296b546cffd756707` | **STABLE** (VAPA + Network Fundamentals + 28 Mixed-Config Fixes · `285/285 PASS`) — [Release Notes](docs/RELEASE_NOTES_v5.1.0.md) |
| **v5.0.0-alpha.3 (VAPA)** | `vatraos-v5.0.0-alpha.3-amd64.iso` | `322.38 MiB` (`338,044,928 B`) | `101d9aae3b48fb08e09dc529320e53b5fe8270a758832769d8cf6372f933d765` | Pre-Release Milestone (VAPA `6/6` VM Repeatability + `36/36` Fault Suite) |
| **v4.0.0** | `vatraos-v4.0.0-amd64.iso` | `322.39 MiB` (`338,046,976 B`) | `ab047d0eae97ac9cb3cd39c6e34e0621e59f676751c651409674a2e0393ed050` | Archived Milestone (Signed OTA + Atomic `TransactionEngine` + Proxy v4) |
| **v3.3.0** | `vatraos-v3.3.0-amd64.iso` | `322.35 MiB` (`338,006,016 B`) | `61bbadfcbf4944d0e5b03f0a4156a72452fafbd7b6b5a79607f18e2775d9b7a6` | Archived Milestone (72h Soak + Carrier BGP/BFD/RPKI) |

### Supported Hardware Reference Profiles

| Profile | Target Workload | Recommended NIC / Driver | Links & Throughput | Qualification Matrix |
| :--- | :--- | :--- | :--- | :--- |
| **Edge (`SOHO` / `SMB`)** | Branch, Hotspot, PPPoE, Multi-WAN | Intel `i226-V` (`igc`) / `i350` (`igb`) | 4× 2.5GbE / 1GbE | [Hardware Matrix](docs/HARDWARE_COMPATIBILITY.md) |
| **Core (`ISP-10G`)** | ISP Edge BGP + RPKI + BFD + VRRP | Intel `X710` (`i40e`) / `E810` (`ice`) | 2–4× 10G SFP+ | [Hardware Matrix](docs/HARDWARE_COMPATIBILITY.md) |
| **Carrier (`CARRIER-25G`)** | High-Throughput Core / IXP / EVPN | Mellanox `ConnectX-5/6` (`mlx5_core`) | 2× 25G/100G QSFP28 | [Hardware Matrix](docs/HARDWARE_COMPATIBILITY.md) |

---

## 4. Verification & Qualification Results

All staging measurements below were captured on live nodes `10.72.0.36` (`Vatra-Cloud`) and `10.72.0.41` (`Vatra-Core` peering with `Mikrotik-Core` `10.72.0.1` AS `65001`) running FRRouting `10.3`, Linux `6.12.118`, `nftables` `default-deny` (`G3–G10`), and TLS `:8443`.

### Table 1 — 72-Hour Reliability Soak & Live Staging Verification

| Test / Gate | Window / Target | Measured Result | Evidence |
| :--- | :--- | :--- | :--- |
| **72h Continuous Reliability Soak** | `2026-11-27T10:11Z` → `2026-11-30T10:21Z` (`72h09m52s`) | `NRestarts=0` (`vatracloud`, `vatraos`, `frr`), `0 MiB` swap, `0` journal errors | [QUALIFICATION_v2.1.0_SOAK.md](docs/QUALIFICATION_v2.1.0_SOAK.md) |
| **Firewall & API Hardening (`G3–G10`)** | `10.72.0.41` (`enp0s8`) | `policy drop` active, `iperf3`/`avahi` disabled, TLS `:8443` + `127.0.0.1:8080` | [V2.1.0_FIREWALL_STAGING_QUALIFICATION.md](docs/V2.1.0_FIREWALL_STAGING_QUALIFICATION.md) |
| **Kernel Drift Self-Healing** | Deleted `table 201` default route on `10.72.0.41` | Auto-restored by Netlink reconciler in **`< 4s`** (`circuitOpen: false`) | `tests/v220-kernel-reconciler.test.mjs` |
| **ISP BGP + BFD + RPKI (`v3.1.0`)** | `10.72.0.41` ↔ `10.72.0.1` | `bfdd=yes`, `frr-rpki-rtrlib` (`-M rpki`), `received/advertised` RIB live | `tests/v310-bfd-rpki.test.mjs` (`5/5 PASS`) |
| **HA VRRP + Conntrackd (`v3.2.0`)** | `10.72.0.41` | `keepalived -t` syntax PASS, `conntrackd 1:1.4.8-2`, `124` live flows | `tests/v320-ha-conntrack.test.mjs` (`6/6 PASS`) |
| **Carrier Overlay (`v3.3.0`)** | `10.72.0.41` | `vxlan` + `mpls_router` loaded, `vxlan999` live test, LDP `10.72.0.1` active | `tests/v330-carrier-defense.test.mjs` (`4/4 PASS`) |
| **ISP BGP Hardening (`RFC 8212`)** | Audit & Anti-Route-Leak Engine | `auditIspBgpHardening()` + `PL-BOGONS-V4` / `RM-*-IN/OUT` verified | `tests/v331-isp-bgp-hardening.test.mjs` (`4/4 PASS`) |
| **Release Gate Verification** | Full Repo (`v3.3.0`) | `syntax=53`, `sh_lf=9`, `manifest_files=170` → **PASS** | `scripts/verify-release-gate.mjs` |

### Table 2 — Honest Platform Comparison

| Capability | **VatraOS (`v3.3.0`)** | **VyOS** | **pfSense (FreeBSD)** | **BIRD (Linux + BIRD)** |
| :--- | :--- | :--- | :--- | :--- |
| **NOC GUI & MDI Workflow** | **Multi-window MDI + CLI + API** | CLI only | WebGUI (slower for routing) | Config files only |
| **Zero-Public-IP Cloud Fleet** | **Built-in (`VatraCloud` + `RelayHub`)** | None built-in | None built-in | None |
| **Self-Healing & Guardrails** | **Netlink Reconciler + Safe Mode + RFC 8212 Audit** | Commit-confirm + A/B | Config snapshots | Manual |
| **BGP Full-Table / IXP Scale** | FRR 10.3 (pending >1M bare-metal bench) | **Battle-tested + VPP/DPDK** | Limited | **Fastest & lowest RAM** |
| **Firewall / UTM Maturity** | `nftables` + Suricata IPS hooks | `nftables` | **Broadest UTM ecosystem** | None (routing only) |

---

## 5. VatraCloud Platform & Ecosystem

Deploy VatraOS across your network without static public IPs or complex VPN jump hosts:

- **Project Portal:** **[https://techsolutionnusantara.my.id](https://techsolutionnusantara.my.id)** (or **[GitHub Pages](https://rozzulabil-dev.github.io/Vatra-OS/)**) — Architecture overview, verified qualification metrics, and release portal.
- **VatraCloud SaaS Controller:** **[https://cloud.techsolutionnusantara.my.id](https://cloud.techsolutionnusantara.my.id)** — Start on the **Free** plan, or upgrade to **Business (`CTN-ORG-XXXXXX`)** for shared team ownership, 5-role RBAC (`owner`, `admin`, `network_engineer`, `operator`, `auditor`), `audit.jsonl` compliance logs, and persistent `cloud.techsolutionnusantara.my.id/[CODE]` router endpoints.

---

## 6. Quickstart

### Install VatraOS from ISO
1. Flash `vatraos-v5.1.0-amd64.iso` to USB or attach to a VM (`>= 1 GiB` disk, `>= 2 GiB` recommended for A/B upgrades).
2. Boot and log in (`vatraos` / `vatraos`) → run the disk installer:
   ```bash
   sudo vatraos-install-image --disk /dev/sda
   ```
3. Verify appliance status in `vatraos-cli`:
   ```text
   show version
   show hardware
   show system image
   show reconcile
   ```

### Run VatraControl & Test Suite Locally
```bash
npm install
npm start                        # Launches VatraControl MDI client (default :8299)
node scripts/verify-release-gate.mjs
```

### Remote Management via VatraCloud (`cloud.techsolutionnusantara.my.id`)

VatraOS connects outbound over HTTPS/WSS (`:443`) to `https://cloud.techsolutionnusantara.my.id`, so no public IP or inbound port-forwarding is required.

1. **Check Device ID, Claim Code, and relay status** on the router (`vatra-cli`):
   ```text
   show service cloud-remote
   show cloud status
   ```
2. **Ensure `cloud-remote` points to `https://cloud.techsolutionnusantara.my.id` and is enabled** (default on fresh installs):
   ```text
   configure terminal
   ip service cloud-remote url https://cloud.techsolutionnusantara.my.id
   ip service cloud-remote enable
   end
   write memory
   ```
3. **Claim the router on `https://cloud.techsolutionnusantara.my.id`**:
   Sign in (Free Community or Business Organization) and claim the router using the `Device ID` + `Claim Code`, or open the `Claim URL (QR)` printed by `show service cloud-remote`.
4. **Access remotely**:
   Manage the router directly from the VatraCloud dashboard (`https://cloud.techsolutionnusantara.my.id`), or connect the **VatraControl** desktop client to the router's Cloud Identity URL (`https://cloud.techsolutionnusantara.my.id/<CODE>`).
5. **Re-binding / transfer**:
   To unbind a router and generate a fresh Claim Code, run `cloud reset-binding confirm` in `vatra-cli`.

---

## 7. Documentation & Contact

- **Operations Guide:** [docs/VATRAOS_v3.0_OPERATIONS_GUIDE.md](docs/VATRAOS_v3.0_OPERATIONS_GUIDE.md)
- **Infrastructure as Code (Ansible & Terraform):** [infra/README.md](infra/README.md)
- **Release Notes & Roadmaps:** [docs/RELEASE_NOTES_v5.1.0.md](docs/RELEASE_NOTES_v5.1.0.md) · [docs/RELEASE_NOTES_v4.0.0.md](docs/RELEASE_NOTES_v4.0.0.md) · [docs/RELEASE_NOTES_v5.0.0-alpha.md](docs/RELEASE_NOTES_v5.0.0-alpha.md) · [docs/RELEASE_NOTES_v3.0.0.md](docs/RELEASE_NOTES_v3.0.0.md) · [docs/VATRAOS_ROADMAP_v3.1.md](docs/VATRAOS_ROADMAP_v3.1.md)
- **Hardware Compatibility:** [docs/HARDWARE_COMPATIBILITY.md](docs/HARDWARE_COMPATIBILITY.md)
- **Website & Commercial Inquiries:** **[https://techsolutionnusantara.my.id](https://techsolutionnusantara.my.id)** · **[https://cloud.techsolutionnusantara.my.id](https://cloud.techsolutionnusantara.my.id)**
