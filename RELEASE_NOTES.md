# VatraOS + VatraControl v0.4.0 Release Notes

**Release Date:** 2026-11-25  
**Status:** v0.4.0 (Validated on VirtualBox Linux VM `10.72.0.41` + Interoperable with MikroTik RouterOS v7 `10.72.0.1`)

## Highlights
- **Real-Lab Verified Protocols (`VatraOS` ↔ `MikroTik GX4 VANTARA`):**
  - Static Route, Policy-Based Routing (`ip rule`), WireGuard X25519 VPN Tunnel, eBGP Peering (`AS 65041` ↔ `AS 65001`), OSPF Adjacency (`Full`), MPLS / LDP (`OPERATIONAL`), `nftables` Isolation & Masquerade, Safe Mode Transactional Rollback, Bootstrap Gate (`503` → `200`), Hotspot Auth/Isolation, and AES-256-GCM Encrypted Backup.
  - Benchmark `iperf3` TCP throughput on VM kernel: **12.5–12.8 Gbits/sec** (0 retransmits).
- **New & Fixed in v0.4.0:**
  - Native **MPLS / LDP** state, FRR generator, CLI (`mpls ldp ...`, `show mpls ldp`), and VatraControl UI.
  - Single-instance FRR `router ospf` fix + `no bgp ebgp-requires-policy`.
  - Instant Vatra-CLI `?` contextual help in `vatraos-cli` (`keypress` without Enter).
  - Safe device-route (`dev wg0`) & DHCP route parsing, default `pppoe-server` disabled, and upgrade-safe `install-linux-router.sh`.

## Verification
Run all 8 regression suites (zero external npm dependencies):
```bash
node --test tests/*.test.mjs
```
