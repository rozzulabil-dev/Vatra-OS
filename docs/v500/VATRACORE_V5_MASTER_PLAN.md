# VatraCore v5.0 — Master Plan

**Target Philosophy:** *Adaptive, Policy-Aware, Queue-Aware Internet Routing*  
**Core Innovation:** [Vatra Adaptive Packet Architecture (VAPA)](./VAPA_ARCHITECTURE_SPEC.md)  
**Baseline:** VatraCore v4.0.0 (`v4.0.0-rc1` + Tracks 1–4)

---

## 1. Why VatraCore v5.0 Exists

The primary challenge of modern internet routers (ISP edge, Internet Gateway, BNG, Multi-WAN, CGNAT, and managed routers) is **not** chasing synthetic 100 Gbps / 100 Mpps numbers in isolation. It is **maintaining throughput, low latency, fairness, and operational stability simultaneously** when NAT/CGNAT, PPPoE, QoS/AQM, firewalling, and Multi-WAN are active together.

VatraCore v5.0 addresses the six real-world bottlenecks:
1. **CPU Packet Processing & Queue Contention** (single-queue / lock bottlenecks leaving total CPU at 20–40% while throughput stalls)
2. **QoS & Bufferbloat** (maintaining sub-millisecond interactive responsiveness under link saturation)
3. **PPPoE & Subscriber Processing** (per-subscriber policy, VLANs, accounting, and shaping in the pipeline)
4. **Conntrack, NAT & CGNAT State Pressure** (table lookups, port allocation, memory pressure, and logging)
5. **NIC, IRQ, RSS, NUMA & PCIe Locality** (preventing cross-NUMA overhead and imbalanced RX/TX queues)
6. **Multi-WAN & Routing Convergence** (detecting degraded-but-UP links via latency/loss/retransmission evidence)

---

## 2. Six-Phase Roadmap

| Phase | Name | Scope & Deliverables |
| :--- | :--- | :--- |
| **Phase 0** | **Baseline Profiler** | Measure real VatraOS v4 bottlenecks across 1G/2.5G/10G, 64B–1500B/IMIX, 1–100k flows, per-core CPU, IRQ per-queue, NUMA, PCIe, NAT/CGNAT, PPPoE, and QoS. |
| **Phase 1** | **Kernel Optimization** | NUMA-aware NIC allocation, automated IRQ affinity pinning, RSS validation, queue-to-core mapping, and PCIe diagnostics (`router-os/lib/vapa-kernel-tuner.mjs`). |
| **Phase 2** | **Adaptive Processing (VAPA Prototype)** | Flow Admission Controller, eligibility rules, telemetry feedback loop, adaptive processing profiles, fast-path safety validation, and automatic rollback. |
| **Phase 3** | **Adaptive Queueing** | Multi-queue QoS architecture (`fq_codel` / `cake_mq`), per-subscriber QoS, AQM/ECN/L4S, queue-aware telemetry, and fairness verification. |
| **Phase 4** | **Selective eBPF / XDP** | Ingress XDP classification, `XDP_REDIRECT`, policy-aware acceleration with automatic `nftables netdev` fallback, and CPU affinity alignment. |
| **Phase 5** | **Experimental Dataplane** | Optional VPP/DPDK backend benchmarked against native Linux with NUMA-aware workers, zero-copy, and PCIe validation. |

---

## 3. Standardized Benchmark Matrix

Every VatraCore v5 qualification run must document **hardware model, NIC/driver/firmware, Linux kernel version, packet sizes, flow count, and test methodology**, covering:

- **64B / 1500B / IMIX Forwarding** (PPS, throughput, CPU efficiency, and loaded latency)
- **Single-Flow vs. 1,000–100,000 Flows** (scaling & hash distribution)
- **NAT / CGNAT & PPPoE Scaling** (port allocation, state lookup, subscriber density)
- **QoS Latency Under Load** (interactive RTT during 100% link saturation)
- **Multi-WAN Failover & Stability** (degradation detection without oscillation)
- **IRQ Balance & NUMA Locality** (per-core distribution & cross-node overhead)
- **Control-Plane Stress & 24h–7d Staged Soak** (API responsiveness under dataplane load, zero leaks/drift)
