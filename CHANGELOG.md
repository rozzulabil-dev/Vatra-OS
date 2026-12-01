# Changelog

## v0.4.0 — Real-Lab Integration & MPLS/LDP Release

- **MPLS / LDP Native Support:** Added `routing/mpls` state, FRRouting `mpls ldp` config generation, Vatra-CLI (`mpls ldp router-id|transport-address|interface`, `no mpls ldp`, `show mpls ldp`), and Vatra-UI **Routing -> MPLS / LDP**.
- **FRRouting Lab Fixes:** Fixed `router ospf` syntax (single-instance FRR `ospfd`) and added `no bgp ebgp-requires-policy` under `router bgp` for immediate eBGP prefix exchange.
- **Device & DHCP Route Handling:** `parseIpRouteJson()` marks device/link-scope routes (`dev wg0`) as `connect: 'true'` and DHCP routes as `dynamic: 'true'`; `renderLinuxConfigs()` supports device routes (`dev <iface>`).
- **Vatra-CLI Instant `?` Help:** Added `CMD_HELP` + `contextualHelp()` + `/rest/help` IPC + TTY `keypress` `?` handler in `shell.mjs`.
- **Safe Defaults & Installer Upgrade:** Default `pppoe-server` set to `disabled: 'true'`; `install-linux-router.sh` preserves existing `config.json`, enables `bgpd`/`ospfd`/`ldpd`, and restarts `vatraos` on upgrade.

## v0.3.0-rc6 — Service Runtime & Persistence Transaction Integrity

- **Service Runtime Rollback (`router-os/lib/linux-apply.mjs`):** On transaction failure, old config files for `dnsmasq`, `FRRouting`, `accel-ppp`, `chap-secrets`, and `WireGuard` are restored atomically **before** reloading the daemon runtime; newly created WireGuard interfaces and their config files are removed on rollback.
- **Startup Persistence Inside Transaction:** Moved `system/owned-kernel` update and `state.saveStartup()` inside the `applyAllToLinux()` transaction boundary with compensating snapshot restoration on failure.
- **Atomic Managed File Writes:** Added `writeManagedFileAtomic()` (`.tmp` + `.bak` + `renameSync` preserving file permissions) so partial write or rename failures never corrupt existing configs.
- **Full ECMP Route Restoration:** Updated `buildRouteRestoreArgs()` to preserve `table`, `metric`, `proto`, and `scope` on ECMP nexthop routes.
- **Tests:** Added `tests/rc6-service-persistence.test.mjs` verifying live daemon runtime state, disk files, ownership, and startup file snapshots across rollback and write-failure scenarios.

## v0.3.0-rc5 — Full-System Transaction Hardening (Kernel + Filesystem + Services)

- **Unified Transaction Manager (`router-os/lib/linux-apply.mjs`):** Added LIFO journal coverage for `sysctl net.ipv4.ip_forward`, `ip link set` (MTU and UP/DOWN), VLAN & WireGuard link creation, full-attribute route & ECMP nexthop restoration (`buildRouteRestoreArgs()`), multi-rule-per-preference `ip rule` snapshots, atomic `/etc/vatraos/nftables.conf` file + runtime rollback (`writeManagedFile()`), and transactional service config files + reloads (`dnsmasq`, `frr`, `accel-ppp`, `wg`).
- **Atomic Backup Restore (`router-os/lib/state.mjs`, `vatra-api.mjs`):** Moved `saveStartup()` inside the restore transaction `try/catch` with startup-file rollback and added `servicesApplied` status reporting.
- **Tests:** Added `tests/rc5-full-transaction.test.mjs` comparing full before/after kernel + file + service snapshots across 14 failure/rollback scenarios.

## v0.3.0-rc4 — Kernel Transaction Journal & Restore Hardening

- **Kernel Transaction Journal (`router-os/lib/linux-apply.mjs`):** Added LIFO compensating rollback journal in `applyAllToLinux()` covering `ip addr`, `ip route`, WireGuard `AllowedIPs` routes, `ip rule`, `ip link`, and `nftables`. Reports explicit `rolledBack`, `rollbackFailed`, `rollbackCompleted`, and `rollbackErrors` without touching unmanaged external host resources.
- **Backup Restore Transaction Safety (`router-os/lib/state.mjs`, `vatra-api.mjs`):** Updated `restoreEncryptedBackup()` to preserve destination `system/owned-kernel` (preventing cross-device ownership leakage), roll back state + startup config on kernel/rollback failure, and distinguish `configRestored`, `kernelApplied`, and `rollbackCompleted` in `POST /api/v1/backup/restore`.
- **Tests:** Added `tests/rc4-transaction-tests.test.mjs` with a stateful `SimLinuxKernel` verifying partial kernel failures, rollback failures, and cross-device backup restore safety.

## v0.3.0-rc3 — Post-RC2 Audit Remediation (POSIX ZIP, V-04 WG, V-10 Atomic, V-15 Reconcile)

- **ZIP Packaging:** Rebuilt release archive with POSIX forward-slash (`/`) entry paths for clean `unzip` extraction on Linux.
- **V-04 (WireGuard):** Added `addWgRouteArgs` comparison against live Linux routes in `computeKernelDiff()` so `updateOwnedKernelResources()` only claims WireGuard routes newly created by VatraOS.
- **V-10:** Made `state.set()` validate a candidate copy before mutating state and rejected all duplicate `routing/rule` priorities unconditionally (including identical rules) in `buildIdempotentRuleOps()`.
- **V-15:** Updated `restoreEncryptedBackup()` and `POST /api/v1/backup/restore` to reconcile restored configuration with the Linux kernel (`applyAllToLinux`) and automatically roll back on failure.

## v0.3.0-rc2 — RC1 Audit Fixes (V-04, V-10, V-15, Docs)

- **V-04:** Added `updateOwnedKernelResources()` in `router-os/lib/linux-apply.mjs` so `system/owned-kernel` only records IPs and routes newly created by VatraOS (`diff.addAddrArgs` / `diff.addRouteArgs`), never claiming pre-existing host IPs or external DHCP routes.
- **V-10:** Rejected duplicate policy routing rule priorities explicitly in `buildIdempotentRuleOps()` (`linux-apply.mjs`) and `state.add()` / `state.set()` (`state.mjs`) instead of silently overwriting.
- **V-15:** Added `restoreEncryptedBackup()` in `state.mjs` and `POST /api/v1/backup/restore` (`admin` scope) in `vatra-api.mjs` + OpenAPI 3.0 spec.
- **Docs:** Updated `router-os/README.md` to document the mandatory first-boot bootstrap gate instead of passwordless `admin` login.

## v0.3.0-rc1 — Security & Kernel-Safety Hardening (Batch 1 + Batch 2)

### Batch 1 — Security & Kernel Safety
- **V-01:** Enforced group-based scope authorization for Basic Auth alongside Bearer API keys in `router-os/lib/vatra-api.mjs` (`verifyUserWithGroup()` in `state.mjs`).
- **V-02:** Added strict `STATE_READ_ALLOWLIST` / `STATE_WRITE_ALLOWLIST` and path normalization on `/api/v1/state/{path}`.
- **V-03:** Removed global `flush ruleset` in `router-os/lib/linux-apply.mjs`; replaced with table-scoped reset (`inet vatra_filter` and `ip vatra_nat`).
- **V-04:** Added `system/owned-kernel` ownership tracking in `computeKernelDiff()` and `applyAllToLinux()` so VatraOS never deletes unmanaged host IPs or DHCP routes.
- **V-11:** Restricted `applyKernelChange()` to committed (`persist: true`) state mutations to preserve Safe Mode transaction boundaries.

### Batch 2 — Security & Kernel Hardening
- **V-05:** Added mandatory first-boot administrator password bootstrap (`needsBootstrap()`, `completeBootstrap()`, `/api/v1/bootstrap` on loopback, `503` gate until bootstrapped).
- **V-06:** Secured Hotspot `GET /status` behind Bearer, Basic, or client session token authentication.
- **V-07:** Bound Hotspot `POST /logout` to verified caller IP + session token (preventing cross-client session termination).
- **V-08:** Added WireGuard `AllowedIPs` route generation (`collectWgPeerRoutes()`) and ownership cleanup (`delWgRouteArgs`).
- **V-10:** Made Policy Routing `ip rule` generation and application idempotent via `buildIdempotentRuleOps()` (`ip rule del pref <n>` before `add`).
- **V-12:** Hardened `router-os/deploy/vatraos.service` with `NoNewPrivileges`, `ProtectSystem=strict`, `ProtectHome`, `PrivateTmp`, `ReadWritePaths`, and `CapabilityBoundingSet`.
- **V-13:** Added configurable `readJson()` body size limit (`ROUTER_MAX_JSON_BYTES`, default 256 KiB) returning HTTP `413`.
- **V-14:** Added CIDR allowlist (`ROUTER_API_ALLOW`), optional TLS (`tls.createServer`), bootstrap lock, and group permission enforcement on Binary API (`8728`).
- **V-15:** Added `scrypt` + `aes-256-gcm` encrypted backup export/import (`POST /api/v1/backup/encrypted`) and `0600` permissions on startup `.bak` files.
