<!-- markdownlint-disable MD033 MD041 -->
<h1 align="left">VatraOS</h1>

<div align="center">
  <img src="docs/assets/vatra-logo.png" alt="VatraOS by Vantara Infrastructure Technology" width="260" />
</div>

<hr>

<div align="center">
  <a href="https://techsolutionnusantara.my.id" target="_blank"><img alt="Vantara Infrastructure Technology" src="https://img.shields.io/badge/Vantara_Infrastructure_Technology-Official_Website-2563eb?style=for-the-badge&logo=googlechrome&logoColor=white"/></a>
  <a href="https://cloud.techsolutionnusantara.my.id" target="_blank"><img alt="VatraCloud SaaS" src="https://img.shields.io/badge/VatraCloud-Fleet_Controller-0ea5e9?style=for-the-badge&logo=cloudflare&logoColor=white"/></a>
  <a href="https://rozzulabil-dev.github.io/Vatra-OS/" target="_blank"><img alt="Research Portal" src="https://img.shields.io/badge/Research_Portal-v3.3.0-0f172a?style=for-the-badge&logo=githubpages&logoColor=white"/></a>
</div>

<div align="center">
  <img alt="72h Soak" src="https://img.shields.io/badge/72h_Soak-0_Restarts-0d9488?style=flat-square"/>
  <img alt="Release Gate" src="https://img.shields.io/badge/Release_Gate-PASSED-16a34a?style=flat-square"/>
  <img alt="Firewall" src="https://img.shields.io/badge/nftables-Default_Deny-4f46e5?style=flat-square"/>
  <img alt="API Security" src="https://img.shields.io/badge/API-TLS_Hardened-334155?style=flat-square"/>
</div>

<br>

> **Proprietary Source & Methodology Notice:** This public repository publishes verified qualification reports, release artifacts, documentation, and research milestones for **VatraOS**. Internal source code, reconciliation heuristics, and production build pipelines are maintained privately by **Vantara Infrastructure Technology**.

---

## 1. Overview

**VatraOS** is an independent, Debian-based Linux Network Operating System built for **ISPs, Managed Service Providers (MSPs), and Multi-Site Enterprises** by **[Vantara Infrastructure Technology](https://techsolutionnusantara.my.id)**.

- **Routing & Control Plane:** FRRouting (`bgp`, `ospf`, `bfd`, `rpki`, `ldp`), VRRP + stateful conntrack sync, VRF/EVPN/MPLS overlays, and `nftables` default-deny security.
- **Resilience & Self-Healing:** Ownership-aware kernel drift recovery (`< 4s`), 3-way route ownership governance, Safe Mode commit-confirm, and dual-slot A/B image rollback.
- **Management Ecosystem:** **VatraControl** (multi-window NOC client with **Vatra Neighbor** peer discovery) and **VatraCloud** (zero-public-IP outbound fleet controller with multi-tenant RBAC).

---

## 2. Bootable ISO Releases

| Version | Image File | Size | SHA-256 | Status |
| :--- | :--- | :--- | :--- | :--- |
| **v3.3.0 (Latest)** | `vatraos-v3.3.0-amd64.iso` | `322.35 MiB` | `61bbadfcbf4944d0e5b03f0a4156a72452fafbd7b6b5a79607f18e2775d9b7a6` | **QUALIFIED** |
| **v3.0.0** | `vatraos-v3.0.0-amd64.iso` | `321.97 MiB` | `f86f3a5e5ca7df6a84501f22b2a02a291100943c61cf4fb81c5f38c8ddbc03fb` | Archived Milestone |

---

## 3. Qualification & Reliability Summary

| Gate / Verification | Result | Reference |
| :--- | :--- | :--- |
| **72h Continuous Live Soak** | `72h09m52s` · `0` daemon restarts · `0 MiB` swap | [Soak Report](docs/QUALIFICATION_v2.1.0_SOAK.md) |
| **Kernel Drift Recovery** | Auto-restored owned routes in `< 4s` with 3-way ownership | [Operations Guide](docs/VATRAOS_v3.0_OPERATIONS_GUIDE.md) |
| **VatraCloud Public Qualification** | Outbound NAT-traversal, persistent device revocation & 7-actor RBAC verified | [Cloud Qualification](docs/PUBLIC_CLOUD_QUALIFICATION.md) |
| **Hardware Compatibility** | Transparent status tiers (`Compatible`, `Tested`, `Qualified`, `Unsupported`) | [Hardware Matrix](docs/HARDWARE_COMPATIBILITY.md) |

> **Scope Note:** Current live soak testing runs on x86-64 virtualization (KVM/Proxmox). Physical bare-metal 10G/25G NIC benchmarks and thermal soak are scheduled for the next physical lab phase.

---

## 4. Links & Resources

- **Official Website:** [https://techsolutionnusantara.my.id](https://techsolutionnusantara.my.id)
- **VatraCloud Portal:** [https://cloud.techsolutionnusantara.my.id](https://cloud.techsolutionnusantara.my.id)
- **Research & Qualification Page:** [https://rozzulabil-dev.github.io/Vatra-OS/](https://rozzulabil-dev.github.io/Vatra-OS/)
- **Operations Guide:** [docs/VATRAOS_v3.0_OPERATIONS_GUIDE.md](docs/VATRAOS_v3.0_OPERATIONS_GUIDE.md)
- **Hardware Compatibility:** [docs/HARDWARE_COMPATIBILITY.md](docs/HARDWARE_COMPATIBILITY.md)
