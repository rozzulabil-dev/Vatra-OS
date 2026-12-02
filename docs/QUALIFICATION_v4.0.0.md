# VatraCore v4.0 — Qualification Report (`QUALIFICATION_v4.0.0.md`)

**Methodology:** [PILAR4_QUALIFICATION_PLAN.md](file:///C:/Users/lenovo/.gemini/antigravity/scratch/winbox-classic/docs/v400/PILAR4_QUALIFICATION_PLAN.md)  
**Raw Evidence:** [qualify-v400-controlplane.json](file:///C:/Users/lenovo/.gemini/antigravity/scratch/winbox-classic/docs/v400/evidence/qualify-v400-controlplane.json)  
**Generated:** `2026-12-01T15:07:43.098Z`

---

## 1. Qualification Scope & Environment

| Field | Measured Value |
| :--- | :--- |
| **Platform / Arch** | `win32` / `x64` |
| **CPU Model** | `Intel(R) Xeon(R) CPU E5-2680 v2 @ 2.80GHz` (`20` cores) |
| **Total RAM** | `23.93 GB` |
| **Node.js Version** | `v24.22.3` |
| **VatraOS Baseline Version** | `3.3.0` |
| **Harness Command** | `node scripts/qualify-v400.mjs --out docs/v400/evidence/qualify-v400-controlplane.json` |

---

## 2. Control-Plane & OTA Lifecycle Benchmarks

| Benchmark | Iterations / Scope | Measured Result | Gate Status |
| :--- | :--- | :--- | :--- |
| **Transaction Commit (`tx_commit_latency`)** | `20` sequential begin -> stage -> commit cycles | `avg = 11.97 ms`, `p95 = 20.63 ms`, `max = 20.63 ms` | **PASS** |
| **Historical Rollback (`tx_historical_rollback`)** | Rollback to `revId = 1` | `18.30 ms` | **PASS** |
| **Commit-Confirm Auto-Rollback (`tx_commit_confirm_rollback`)** | `confirmSeconds = 1` timer expiration + state revert | `1323.41 ms` | **PASS** |
| **OTA Ed25519 Signature Verify (`ota_ed25519_verify`)** | `50` iterations | `avg = 0.42 ms`, `p95 = 0.65 ms`, `max = 1.33 ms` | **PASS** |
| **OTA Stage, Install & Confirm (`ota_stage_install_confirm`)** | Ed25519 + SHA-256 + backup + `.ota-pending.json` + confirm | `14.63 ms` | **PASS** |
| **OTA Rollback (`ota_rollback`)** | Restore pre-update backup | `6.01 ms` | **PASS** |

---

## 3. Reliability & Failure Recovery Matrix

| Test Case | Duration / Target | Evidence / Detail | Gate Status |
| :--- | :--- | :--- | :--- |
| **Interrupted Transaction (`rel_interrupted_tx`)** | `218.88 ms` | `.pending-tx.json` boot recovery restored `Before-Crash` | **PASS** |
| **Failed Apply Composite Rollback (`rel_failed_apply_rollback`)** | `2.97 ms` | Rollback executed `destroy table netdev vatra_xdp_fallback`; zero global `nft flush ruleset` | **PASS** |
| **OTA Interrupted Upgrade Recovery (`rel_ota_interruption`)** | `15.32 ms` | `recoverInterruptedUpdate()` restored `4.0.0` & logged `ota_interrupted_recovery` | **PASS** |
| **OTA Tamper Fail-Closed (`rel_ota_tamper_fail_closed`)** | `2.71 ms` | Ed25519 tamper rejected `403 OTA_SIGNATURE_INVALID`; SHA mismatch rejected `OTA_SHA_MISMATCH` | **PASS** |
| **Telemetry Failure / Stale Fallback (`rel_telemetry_failure`)** | `1.15 ms` | `readLiveKernelSnapshot()` returned `status=unavailable`, `stale=true` without throwing | **PASS** |
| **HA Signed State Sync (`rel_ha_sync_integrity`)** | `135.97 ms` | Valid HMAC-SHA256 sync applied; tampered signature rejected (`401`) | **PASS** |
| **Service Restart (`systemctl restart vatraos.service`)** | `10.72.0.41` (`VATRA-OS`) | `/var/log/vatraos/qualification-20261201T154402Z/recovery.log`: `active`, `/api/v1/health` `version=4.0.0`, `qualify-v400.mjs` `PASS` (`6/6` benchmarks, `6/6` reliability) | **PASS** |
| **Kernel State Recovery (`KernelReconciler`)** | Linux bare-metal / VM | Run `./scripts/qualify-v400-linux.sh --recovery` on target Linux node | **NOT TESTED** |

---

## 4. Bare-Metal Dataplane Benchmarks & Staged Soak

No fabricated dataplane or soak numbers are recorded here. Execute on the target Linux bare-metal/lab node:

| Category | Required Command | Gate Status |
| :--- | :--- | :--- |
| **Throughput & PPS (TCP 4-stream, UDP 64B/512B/1400B)** | `./scripts/qualify-v400-linux.sh --dataplane <iperf3-server-ip>` | **NOT TESTED** |
| **DDoS / Flood Drop (`nftables` vs `netdev` vs `XDP`)** | `./scripts/qualify-v400-linux.sh --dataplane <iperf3-server-ip>` | **NOT TESTED** |
| **Latency Under Load (Auto-CAKE `diffserv4 ack-filter`)** | `./scripts/qualify-v400-linux.sh --dataplane <iperf3-server-ip>` | **NOT TESTED** |
| **Routing Convergence (BGP + BFD sub-second)** | `./scripts/qualify-v400-linux.sh --inventory` + lab FRR/BFD peer | **NOT TESTED** |
| **Staged Soak Stage 1 (`24 Hours`)** | `./scripts/qualify-v400-linux.sh --soak 24h` | **NOT TESTED** |
| **Staged Soak Stage 2 (`72 Hours`)** | `./scripts/qualify-v400-linux.sh --soak 72h` | **NOT TESTED** |
| **Staged Soak Stage 3 (`7 Days`)** | `./scripts/qualify-v400-linux.sh --soak 7d` | **NOT TESTED** |

---

## 4B. Linux Lab Node (`10.72.0.41` — `VATRA-OS`, Debian 13 Linux `6.12.118+deb13-amd64`)

**Raw Evidence:** [qualify-v400-linux-10.72.0.41.json](file:///C:/Users/lenovo/.gemini/antigravity/scratch/winbox-classic/docs/v400/evidence/qualify-v400-linux-10.72.0.41.json)  
**Executed:** `2026-12-01T15:36:27.283Z`

### Hardware & Software Inventory (`10.72.0.41`)
- **Kernel / OS:** `Linux VATRA-OS 6.12.118+deb13-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.12.118-1 (2026-11-20) x86_64`
- **CPU / RAM:** `Intel(R) Xeon(R) CPU E5-2680 v2 @ 2.80GHz` (`4` cores), `1.93 GB` RAM
- **Interfaces:** `enp0s8`, `enp0s8.100@enp0s8`, `wg0`
- **Toolchain:** Node.js `v22.23.5`, `nftables v1.1.3 (Commodore Bullmoose #4)`, `tc utility, iproute2-6.15.0, libbpf 1.5.0`, `/usr/bin/iperf3` present, `vatraos.service: active`

### LiveKernelReader Probe (`10.72.0.41`, `PATH` incl. `/usr/sbin:/sbin`)
| Reader | Status | Stale | Measured Count | Gate Status |
| :--- | :--- | :--- | :--- | :--- |
| `readKernelFibRoutes()` (`ip -j route show`) | `ok` | `false` | `3` routes | **PASS** |
| `readKernelLinks()` (`ip -j link show`) | `ok` | `false` | `4` links | **PASS** |
| `readKernelAddrs()` (`ip -j addr show`) | `ok` | `false` | `4` addrs | **PASS** |
| `readKernelQdiscs()` (`tc -j qdisc show`) | `ok` | `false` | `4` qdiscs | **PASS** |

### Linux `qualify-v400.mjs` Benchmarks & Reliability (`10.72.0.41`)
- `tx_commit_latency` (`20` cycles): `avg = 15.04 ms`, `p95 = 28.79 ms`, `max = 28.79 ms` (**PASS**)
- `tx_historical_rollback`: `29.87 ms` (**PASS**)
- `tx_commit_confirm_rollback`: `1377.78 ms` (**PASS**)
- `ota_ed25519_verify` (`50` iterations): `avg = 0.36 ms`, `p95 = 0.51 ms`, `max = 1.47 ms` (**PASS**)
- `ota_stage_install_confirm` (real Linux `tar` backup): `23.34 ms` (**PASS**)
- `ota_rollback` (real Linux `tar` restore): `9.89 ms` (**PASS**)
- Reliability checks (`6/6`): `rel_interrupted_tx` (`414.13 ms`), `rel_failed_apply_rollback` (`4.61 ms`), `rel_ota_interruption` (`34.17 ms`), `rel_ota_tamper_fail_closed` (`2.89 ms`), `rel_telemetry_failure` (`1.68 ms`), `rel_ha_sync_integrity` (`197.79 ms`) (**PASS**)

---

## 5. Gate Decision

- **Control-Plane, OTA Trust Chain & Automated Reliability Gates:** **`PASS`** (`6/6` benchmarks, `6/6` automated reliability checks).
- **Bare-Metal Dataplane & Staged Soak Gates:** **`NOT TESTED`** (awaiting execution on target Linux hardware via `scripts/qualify-v400-linux.sh`).
- **Overall Phase 3 Gate Status:** **`CONDITIONAL / PENDING BARE-METAL DATAPLANE & SOAK`**
