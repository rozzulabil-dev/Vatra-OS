# Vatra Adaptive Packet Architecture (VAPA) — Architecture Specification

**Status:** VatraCore v5.0 Research & Engineering Architecture  
**Master Plan:** [VATRACORE_V5_MASTER_PLAN.md](./VATRACORE_V5_MASTER_PLAN.md)

> **Design Principle:** *Fast-path when safe. QoS when needed. Full processing when policy demands. Optimize when telemetry proves a bottleneck. Roll back when a decision degrades behavior.*

---

## 1. Strict Plane Separation

- **Control / Decision Plane (`routerd.mjs` + `vapa-*` modules):** Periodically samples kernel telemetry (per-core CPU, IRQ balance, queue delay, drop rate, WAN health), evaluates eligibility and confidence scores with hysteresis/hold-down, and atomically updates kernel maps/tables (`nftables`, `tc`, `irq`, `eBPF` maps). **Never processes per-packet traffic in Node.js.**
- **Data Plane (Linux Kernel / eBPF / XDP / `tc` / `nftables`):** Executes 100% of packet admission, classification, forwarding, shaping, and queuing in kernel space.

---

## 2. Adaptive Packet Pipeline

```mermaid
flowchart TD
    RX["NIC RX"] --> RSS["RSS / Queue / IRQ"]
    RSS --> ADM["Packet Admission & Classifier"]
    ADM --> PROF{"Processing Profile"}
    PROF -->|"Simple eligible flow"| FP["Fast Path"]
    PROF -->|"Latency sensitive"| LLQ["Low Latency Queue"]
    PROF -->|"Subscriber / Policy"| SVC["Service Path"]
    PROF -->|"Unknown / Complex"| SLOW["Slow Path"]
    FP --> TXS["TX Queue Scheduler"]
    LLQ --> TXS
    SVC --> TXS
    SLOW --> TXS
    TXS --> TX["NIC TX"]
```

### A. Adaptive Processing Profiles

| Profile | Objective | Processing Behavior |
| :--- | :--- | :--- |
| **Fast** | Maximum throughput | Minimal processing, flowtable / XDP acceleration |
| **Latency** | Preserve responsiveness | Queue-aware scheduling, AQM, ECN/L4S marking |
| **Subscriber** | ISP / PPPoE / VLAN | Per-subscriber policy, shaping, RADIUS accounting |
| **Secure** | Strict firewalling | Stateful inspection, strict policy enforcement |
| **Fallback** | Unknown or complex flows | Full Linux kernel slow-path processing |

### B. Flow Admission Controller

No flow enters Fast Path blindly. A flow is eligible for acceleration **only** if all required semantics are preserved:
1. Flow is established and route is stable.
2. Firewall and security policies have been evaluated.
3. NAT/CGNAT, QoS, and subscriber accounting constraints are either satisfied in the accelerated path or explicitly exempt.
4. No pending policy change invalidates the flow's classification.

### C. Queue-Aware Fast Path & Adaptive Congestion Controller

Fast Path remains observable under load. The Adaptive Congestion Controller monitors queue occupancy, queue delay, drop rate, ECN marking, per-core CPU saturation, NIC queue imbalance, and WAN latency.

To prevent **oscillation**, every adaptation requires:
- **Shadow / Observe Mode** validation before autonomous action
- **Hysteresis & Hold-Down Timers**
- **Confidence Score Thresholds**
- **Automatic Rollback** if post-change telemetry degrades

---

## 3. Experimental Track: Congestion-Aware Flow Migration

```mermaid
flowchart TD
    TEL["Telemetry"] --> DET["Congestion Detection"]
    DET --> CAUSE{"Cause"}
    CAUSE -->|Queue| QOPT["Queue Optimization"]
    CAUSE -->|CPU| PADJ["Processing Adjustment"]
    CAUSE -->|NIC| QREB["Queue Rebalance"]
    CAUSE -->|WAN| PATH["Path Evaluation"]
    QOPT --> VAL["Validation"]
    PADJ --> VAL
    QREB --> VAL
    PATH --> VAL
    VAL --> IMP{"Improved?"}
    IMP -->|Yes| COM["Commit & Observe"]
    IMP -->|No| RB["Rollback"]
```

Unlike naive per-packet load balancing (which breaks stateful NAT and causes packet reordering), VAPA's experimental **Congestion-Aware Flow Migration** only steers **newly admitted eligible flows** (or safe processing-path assignments) after verifying NAT/routing symmetry and holding active sessions stable.
