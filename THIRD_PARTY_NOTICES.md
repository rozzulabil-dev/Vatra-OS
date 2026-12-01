# Third-Party Notices & License Compliance

VatraOS and VatraControl original source code contains **zero external npm dependencies** and is licensed under the MIT License (see `LICENSE`).

When deploying or redistributing VatraOS as a Linux router appliance or VM/ISO image, the following third-party system components are used as separate OS-level packages/processes:

| Component | Role | License | Distribution Obligation (if shipping ISO/VM) |
| :--- | :--- | :--- | :--- |
| **Linux Kernel** | Packet forwarding, netfilter, flowtable, VLANs | GPL-2.0-only | Include license text & corresponding kernel source offer |
| **iproute2** | `ip link`, `ip addr`, `ip route`, `bridge` | GPL-2.0-or-later | Include license text & source offer |
| **nftables** | Stateful firewall, NAT, fastpath flowtable | GPL-2.0-only | Include license text & source offer |
| **FRRouting (FRR)** | OSPF & BGP routing daemons (`vtysh`) | GPL-2.0-or-later | Include license text & source offer |
| **dnsmasq** | DHCP server & DNS forwarder | GPL-2.0 / GPL-3.0 | Include license text & source offer |
| **Node.js** | Control-plane runtime (`routerd.mjs`, `server.mjs`) | MIT | Include Node.js copyright & MIT license notice |
| **Debian / Alpine Linux** | Base OS distribution | DFSG / MIT / GPL | Follow base distribution redistribution notices |
