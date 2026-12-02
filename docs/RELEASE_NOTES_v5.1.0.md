# VatraOS v5.1.0 (Stable) — Release Notes

**Release Date:** 2026-12-03  
**Channel:** Stable  
**Architecture:** x86_64 (`amd64`, Hybrid BIOS + UEFI SquashFS)  
**ISO Image:** `vatraos-v5.1.0-amd64.iso` (`322.40 MiB` / `338,057,216 bytes`)  
**SHA-256:** `1cdf4a0ddd38c75e35beb3ea9c08037810cf6a15eb2a5e5296b546cffd756707`

---

## Summary

`VatraOS v5.1.0` promotes VatraCore v5.x (VAPA Adaptive Packet Architecture) to **Stable** alongside a complete Network Fundamentals implementation and a 28-item cross-feature (mixed-configuration) hardening pass across routing, firewalling, L2 switching/bonding, WAN client dialers, HA, and cloud orchestration.

---

## 1. Network Fundamentals Gaps Identified & Fixed

1. **TCP MSS Clamping (`nftables` `chain forward`)**
   - *Problem:* Tunnel and PPPoE links (WireGuard `1420`, VXLAN `1450`, PPPoE `1492`) risked PMTU blackholes when upstream paths dropped ICMP fragmentation-needed packets.
   - *Fix:* Emitted `tcp flags syn tcp option maxseg size set rt mtu` in `nftables` `chain forward` for both `default-deny` and `legacy-accept` policies (configurable via `mssClamping: false`).
2. **Loose Reverse Path Filtering (`rp_filter = 2`)**
   - *Problem:* Strict `rp_filter=1` silently drops asymmetric Multi-WAN, ECMP, and BGP traffic.
   - *Fix:* Enforced `net.ipv4.conf.all.rp_filter=2` and `net.ipv4.conf.default.rp_filter=2` in `renderLinuxConfigs` and `applyAllToLinux` with transactional journal rollback.
3. **L2 Bridging (STP + VLAN Filtering) & 802.3ad LACP Bonding**
   - *Problem:* No declarative L2 bridge or link aggregation (`bond`) support in the control plane.
   - *Fix:* Added `interface/bridge` (`stp_state`, `vlan_filtering`) and `interface/bond` (`802.3ad`, `miimon`, `lacp_rate`) in topological order, plus `vatra-cli` commands (`bridge`, `bond`, `show bridge`, `show bond`, `no bridge`, `no bond`).
4. **WAN Uplink Clients (DHCPv4 Client & PPPoE Client)**
   - *Problem:* Control plane only supported DHCP Server and PPPoE Server, lacking declarative WAN client dialers.
   - *Fix:* Added `ip/dhcp-client` (`systemd-networkd` `.network` + `networkctl reload`) and `interface/pppoe-client` (`/etc/ppp/peers/vatra-*` + `/etc/ppp/chap-secrets` `0600` with credential sanitization & password redaction in CLI).
5. **IPv6 LAN Router Advertisement (`enable-ra` / SLAAC)**
   - *Problem:* IPv6 lacked automatic LAN prefix advertisement (`RA` / `SLAAC`).
   - *Fix:* Added `ipv6/nd` (`dnsmasq` `enable-ra` + `dhcp-range` for `slaac`, `ra-stateless`, `ra-names`, `ra-only`) and automatic `net.ipv6.conf.all.forwarding=1`.
6. **Declarative NTP Time Sync (`chrony`)**
   - *Problem:* Clock drift could break TLS `:8443`, RPKI, WireGuard, and Ed25519 OTA verification.
   - *Fix:* Added `system/ntp` generating `/etc/chrony/conf.d/vatraos.conf` (`pool ... iburst`, `makestep 1.0 3`, `allow <subnet>`) with transactional `chrony` restart and rollback.

---

## 2. Mixed-Configuration Problems Audited & Fixed (28 Items)

### Firewall, `nftables` & Flowtable
- **Flowtable Rule Ordering:** Moved `flow add @vatra_fastpath` after `ct state invalid drop` and TCP MSS clamping, scoped to `ct state established`, so `SYN` and invalid packets never bypass clamping or drop rules.
- **Flowtable Slave Filtering:** Excluded `bond` slaves and `bridge` ports from `flowtable devices = { ... }` to prevent `nft` validation/offload errors.
- **`ip/service` Precedence Bypass:** Moved `ip/service` disable/ACL `drop` rules above `mgmt-ssh` / `mgmt-vatra-api` `accept` rules in `default-deny` so disabled services cannot be bypassed.
- **`default-deny` Missing Protocol Allowances:** Auto-allowed WAN DHCP client (`udp/68`), NTP `allowSubnets` (`udp/123`), BFD (`udp/3784,3785,4784`), `conntrackd` (`udp/3780`), LAN DHCP server (`udp/67`), LAN DNS (`tcp,udp/53` excluding WAN client interfaces), Hotspot portal (`tcp/8088`), and optional `lanInterfaces -> wanInterface` forwarding.
- **IPv6 Filter Protocol Syntax:** Switched generic protocol rules in `formatFilterRule` to `meta l4proto` so IPv6 rules do not emit `ip6` + `ip protocol` conflicts.
- **Security Engine `auto-merge`:** Added `auto-merge` and CIDR deduplication to `threat_block_v4` and `geoip_block_v4` sets, plus threat-feed blocking in `chain input`.

### Kernel Apply, `dnsmasq`, VXLAN, VRF & Routing
- **Non-`/24` DHCP Pool Math:** Replaced hardcoded `.50–.250` range with 32-bit bitmask subnet calculation so `/25`–`/29` DHCP pools stay within valid host bounds.
- **WAN Rogue-DHCP Prevention:** Emitted `no-dhcp-interface=<wan>` in `dnsmasq.conf` for active WAN DHCP/PPPoE client interfaces.
- **Double-Master Conflict Guard:** Added `detectMixedConfigConflicts()` rejecting interfaces simultaneously claimed by multiple `bond`, `bridge`, or `vrf` masters.
- **Bond Slave Anti-Flap Idempotency:** Skipped `ip link set dev <slave> down` / re-enslave during `applyAllToLinux` when the slave is already enslaved to the target `bond`.
- **Ghost Virtual Link Cleanup:** Tracked `virtualLinks` in `system/owned-kernel` and deleted removed `bridge`, `bond`, and `vlan` interfaces via `computeKernelDiff`.
- **VXLAN Naming & MTU:** Fixed `renderVxlanIpArgs` to include `name` keyword (`ip link add name ...`) for idempotent tracking/rollback and defaulted VXLAN MTU to `1450`.
- **VRF Socket Binding:** Enabled `net.ipv4.tcp_l3mdev_accept=1` and `net.ipv4.udp_l3mdev_accept=1` whenever VRFs are active.
- **Multi-WAN vs Static Default Route:** Suppressed conflicting static `0.0.0.0/0` in table `main` when Multi-WAN owns the active default route.
- **Routing Engine Switch (`FRR` <-> `BIRD`):** Stopped the inactive daemon before starting the active routing engine.
- **Boot Persistence Mirror:** Mirrored `cfgs.nftables` to `/etc/nftables.conf` when present, and wrote `dhcpClientFiles` to `/etc/systemd/network/` + `networkctl reload`.

### Multi-WAN, VAPA, HA, Cloud & CLI
- **Multi-WAN Conntrack Flush:** Added automatic `conntrack -F` on failover route transitions in `WanHealthMonitor`.
- **VAPA Safe Mode & SP-Engine Guards:** Paused `VapaShadowMonitor` actuation while Safe Mode commit-confirm is pending (`safe_mode_paused`) and skipped actuation when `routing/sp` QoS owns the same interface (`sp_qos_conflict`).
- **XDP Virtual Interface Guard:** Added `isVirtualXdpIneligibleIface()` so `lo`, `br*`, `bond*`, `vrf*`, `wg*`, `vxlan*`, `ppp*`, and `tun*` automatically fall back to `nftables_netdev`.
- **HA Standby `dnsmasq` Control:** Updated `renderKeepalivedNotifyScript` to start `dnsmasq` on `MASTER` and stop it on `BACKUP`/`FAULT`.
- **VatraCloud Relay Keepalive:** Enabled `sock.setKeepAlive(true, 15000)` on SSE relay connections to detect silent WAN/PPPoE drops.
- **`show running-config` Export:** Added `bond`, `bridge`, `dhcp-client`, `pppoe-client` (password redacted as `********`), `ipv6 nd`, and `ntp server` output.

---

## 3. Verification & Scope Boundaries

- **Automated Test Suite:** `285 / 285 PASS` across `78` test files (`0` failures, `0` skipped).
- **Release Gate:** `node scripts/verify-release-gate.mjs` PASSED (`syntax=75, sh_lf=13, manifest_files=309`).
- **VAPA Closed-Loop Lab Evidence (inherited from `v5.0.0-alpha.3` on Debian 13, kernel 6.12, VM-to-VM):** `6/6` repeatability PASS (`100%`), `0` idle false positives, `1-stream` unshaped at `625–654 Mbps`, `8-stream` delay reduced by `92.75%–99.22%` (`139.59 -> 10.12 ms`, `463.62 -> 4.52 ms`, `690.41 -> 5.37 ms`).
- **Scope Note:** Physical bare-metal `10G–40G` NIC line-rate benchmarks and `24h–72h` VAPA soak tests remain scheduled for the physical bare-metal lab phase.
