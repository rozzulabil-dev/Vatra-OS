# VatraOS v2.4.0 — Official Hardware Compatibility Matrix & Qualification Profiles

**Document Type:** Hardware Qualification & Sizing Guide  
**Target Release:** Phase 3 (`v2.4.0`)  
**Tooling:** `show hardware` (Vatra-CLI) & `GET /api/v1/hardware/qualify` (VatraAPI)

---

## 1. Supported Operating System & Runtime Baseline

| Component | Requirement / Verified Target |
| :--- | :--- |
| **OS / Architecture** | Debian 13 (Trixie) `amd64`, Linux kernel `6.12+` (`6.12.118+deb13-amd64` verified) |
| **Runtime** | Node.js `v22+` / `v24+` (zero external npm dependencies) |
| **Networking Stack** | `frr` (`bgpd`, `ospfd`, `bfdd`, `ldpd`), `nftables`, `iproute2`, `keepalived`, `dnsmasq`, `wireguard-tools`, `accel-ppp` |

---

## 2. NIC & SFP / SFP+ Compatibility Matrix

Evaluated automatically by [hardware-qual.mjs](file:///C:/Users/lenovo/.gemini/antigravity/scratch/winbox-classic/router-os/lib/hardware-qual.mjs):

| Tier | Kernel Driver | Hardware Class | Operational Notes |
| :--- | :--- | :--- | :--- |
| **Recommended** | `igb`, `igc` | Intel I210/I350 (1G), I225/I226 (2.5G) | Reliable multi-queue & hardware checksums for Entry / Small ISP. |
| **Recommended** | `ixgbe`, `i40e`, `ice` | Intel 10G/25G/40G/100G SFP+ / QSFP | Production ISP standard for `nftables` flowtable & high-PPS BGP/PPPoE. |
| **Recommended** | `mlx5_core` | Mellanox / NVIDIA ConnectX-4/5/6 | High-throughput 10G–100G edge/core links. |
| **Recommended** | `virtio_net`, `e1000e`, `e1000` | KVM VirtIO / Intel PRO/1000 | Qualified in VM/VirtualBox (`10.72.0.41`) and lab appliances. |
| **Limited** | `r8169`, `vmxnet3`, `tg3`, `bnx2x` | Realtek consumer / VMware / Broadcom | Usable for lab or light entry; monitor RX ring drops under sustained PPS. |
| **Unsupported** | `r8152`, `cdc_ether`, `ax88179_178a` | USB Ethernet adapters | **Not supported** for ISP transit (USB bus jitter & link drops). |
| **Unsupported** | `iwlwifi`, `ath9k`, `rtw88` | Wi-Fi adapters | **Not supported** for wired router transit. |

---

## 3. Official Hardware Test Profiles (5 Tiers)

| Profile | Intended Use | Min vCPU | Min RAM | Min Disk | Target Throughput |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Lab Appliance** | Virtualization and testing | 1 | 1024 MiB | 8 GB | 1 Gbps (lab / VM) |
| **Entry Appliance** | Small network / RT-RW Net | 2 | 2048 MiB | 16 GB | 1–2.5 Gbps NAT + Firewall |
| **Small ISP** | PPPoE and NAT | 4 | 4096 MiB | 32 GB | 2.5–5 Gbps PPPoE + NAT |
| **Medium ISP** | Routing and subscriber management | 8 | 8192 MiB | 64 GB | 10 Gbps SFP+ BGP + PPPoE |
| **Enterprise Edge** | VLAN, VRF, BGP | 8 | 16384 MiB | 64 GB | 10–25 Gbps Dual-Stack BGP + VRF |

---

## 4. Live-Verified Baseline (`10.72.0.41` ↔ MikroTik `10.72.0.1`)

- **Data-plane throughput (NAT + `nftables` flowtable):** `9.409 Gbps` single-stream, `11.700 Gbps` (`-P 4`)
- **MPLS LSP forwarding:** `9.732–11.738 Gbps`
- **WireGuard VPN:** `343 Mbps` on 1 vCPU (scales linearly across vCPUs)
- **Kernel Profile (`balanced`):** `fq` qdisc, `bbr` congestion control, `netdev_max_backlog=16384`, `nf_conntrack_max=262144`
- **High Availability & Reconciliation:** `keepalived` VRRP (`vrid=51`, VIP `10.72.0.50/24`), `nftables` `default-deny` (`policy drop`), Netlink Kernel Reconciler (`table 201` < 4s auto-heal), TLS `:8443`.
- **Appliance Install & Recovery:** Minimum 1 GiB disk enforced by `vatraos-install-image.sh`; A/B SquashFS rollback verified via `vatraos-upgrade-image` (`show system image`).
