# VatraOS v3.0.0 — Operations, Administration & Recovery Guide

**Applies To:** VatraOS `v3.0.0` (RouterOS Engine, VatraControl MDI Client, VatraCloud Fleet Controller)

---

## 1. Installation & First-Boot Setup

### 1.1 SquashFS Appliance ISO (`x86_64`)
1. Boot target hardware (`>= 1 GiB` disk, `>= 1024 MiB` RAM) from the VatraOS SquashFS ISO.
2. Log in via console/SSH and enter privileged mode (`enable` → `shell`), then install to disk:
   ```bash
   sudo vatraos-install-image /dev/sda
   ```
3. Reboot into the installed `VATRA_ROOT` / `VATRA_EFI` appliance. Persistent configuration is mounted at `/mnt/vatra-persist/config`.

### 1.2 First-Boot Bootstrap
- Remote API endpoints fail closed (`503`) until the initial administrator password is set via local CLI (`username admin password <strong-pass>`) or loopback `POST http://127.0.0.1:8080/api/v1/bootstrap`.
- CLI privilege escalation (`enable` → `configure terminal`) uses a separate `enable secret` credential.

---

## 2. Configuration & Safe Mode (`commit-confirm`)

VatraOS treats `config.json` as the authoritative desired state.
- **Interactive CLI:** `enable` → `configure terminal` → apply changes → `end`
- **Safe Mode Commit (Recommended for Remote NOC):**
  ```text
  write memory confirm 60
  ! verify reachability / BGP / OSPF
  confirm
  ```
  If `confirm` is not received before the timer expires (or if the SSH/CLI session drops), the daemon automatically rolls back `config.json`, kernel routes, `nftables`, and FRR to the pre-commit snapshot and clears `.pending-tx.json`.
- **Management Reachability Guard:** Commits that drop management connectivity trigger immediate automatic rollback.

---

## 3. CLI & VatraAPI Reference Summary

### 3.1 Essential NOC CLI Commands
| Command | Purpose |
| :--- | :--- |
| `show ip interface brief` / `show interfaces` | Interface status, IPs, and counters |
| `show bgp summary` / `show ip ospf neighbor` | FRR BGP & OSPF adjacency state |
| `show ip bgp neighbors <ip> received-routes\|advertised-routes` | Live per-peer RIB inspection |
| `show reconcile` / `reconcile now\|reset` | Kernel Reconciliation Engine status, drift count, circuit breaker |
| `show hardware` | Host CPU/RAM, NIC drivers, SFP+ link & matched hardware tier |
| `show system image` | Installed A/B SquashFS boot slots & default slot |
| `show cloud` / `show service cloud-remote` | VatraCloud Device ID, Claim Code & relay status |

### 3.2 Essential VatraAPI Endpoints (`https://<router>:8443/api/v1/...`)
- `GET /api/v1/health` (unauthenticated health & bootstrap status)
- `GET /api/v1/telemetry` (unified system, Multi-WAN, HA, VRF, IPv6 telemetry)
- `GET /api/v1/reconcile/status`, `POST /api/v1/reconcile/run`, `POST /api/v1/reconcile/reset-breaker`
- `GET /api/v1/bgp/neighbors/:ip/routes?direction=received|advertised&af=ipv4|ipv6`
- `GET /api/v1/hardware/qualify`
- `GET /api/v1/system/images`, `POST /api/v1/system/images/rollback`
- `GET /api/v1/openapi.json` (full OpenAPI 3.0 spec)

---

## 4. Hardware Compatibility

Refer to [HARDWARE_COMPATIBILITY.md](file:///C:/Users/lenovo/.gemini/antigravity/scratch/winbox-classic/docs/HARDWARE_COMPATIBILITY.md) or run `show hardware` on the router. USB Ethernet (`r8152`, `cdc_ether`, `ax88179_178a`) and Wi-Fi adapters are flagged `unsupported` for ISP transit.

---

## 5. Troubleshooting

1. **Kernel Reconciler Circuit Breaker `OPEN`:**
   - Run `show reconcile` (or `GET /api/v1/reconcile/status`) to inspect `lastError`.
   - Fix the underlying kernel/interface issue, then run `reconcile reset` (`POST /api/v1/reconcile/reset-breaker`).
2. **BGP `received-routes` Empty:**
   - Enable `soft-reconfiguration inbound` on the BGP neighbor if pre-policy routes are needed; otherwise VatraOS automatically falls back to FRR `accepted-routes`.
3. **TLS `:8443` vs Localhost `:8080`:**
   - When `ROUTER_TLS_CERT` & `ROUTER_TLS_KEY` are configured, remote HTTP `:8080` is disabled and bound to `127.0.0.1:8080` only. Connect VatraControl to `<router-ip>:8443` or via **VatraCloud Relay** (`https://cloud.techsolutionnusantara.my.id/<CODE>`).

---

## 6. Upgrade & Recovery

### 6.1 A/B SquashFS Image Upgrade (Zero Config Loss)
```bash
sudo vatraos-upgrade-image add /path/to/vatraos-v3.0.0-amd64.iso --sha256 <expected-sha256>
sudo reboot
```
Persistent `/config` and `/etc/vatraos/tls` are preserved untouched across image slots.

### 6.2 A/B Boot Rollback
```bash
sudo vatraos-upgrade-image list
sudo vatraos-upgrade-image rollback <previous-version>
sudo reboot
```
Or select the previous `VatraOS <version>` slot directly from the GRUB boot menu.

---

## 7. Security Posture

- **Firewall (`default-deny`):** `chain input` and `chain forward` enforce `policy drop` with explicit allowlists for loopback, established/related, ICMPv4/ICMPv6 NDP, management CIDR SSH/TLS (`22`, `8443`, `8728`), and control-plane peers (`BGP 179`, `OSPF 89`, `LDP 646`, `VRRP 112`, `WireGuard 13231`).
- **BGP Session Security:** `TCP-MD5` (`neighbor <ip> password`) + `GTSM` (`neighbor <ip> ttl-security hops <n>`) + `maximum-prefix`.
- **VatraCloud Business Plan:** 5-role Organization RBAC (`owner`, `admin`, `network_engineer`, `operator`, `auditor`), `CTN-ORG-XXXXXX` isolation, single-use invitation & password reset tokens, and append-only `audit.jsonl` with automatic secret redaction.
