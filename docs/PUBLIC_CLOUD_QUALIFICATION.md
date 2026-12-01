# VatraOS v1.1.1 — Public Cloud & Internet Relay Qualification

## 1. Security Pre-Flight (Mandatory Before Public Exposure)

1. **Rotate any lab credentials immediately** via `POST /api/cloud/auth/change-password` (revokes all existing sessions and issues a fresh session token).
2. **Never expose VatraCloud on plain HTTP (`0.0.0.0:8090`) to the public internet.** Bind VatraCloud to `127.0.0.1:8090` behind TLS (Caddy/Nginx Let's Encrypt, or native `VATRACLOUD_TLS_CERT` + `VATRACLOUD_TLS_KEY`).
3. **Disable SSE buffering** on the reverse proxy (`flush_interval -1` in Caddy, `proxy_buffering off;` in Nginx) so `/api/relay/stream` frames arrive immediately.

---

## 2. Public VPS Deployment (`systemd` + Caddy)

```bash
sudo unzip -o VatraOS-v1.1.1.zip -d /opt/vatraos
sudo cp /opt/vatraos/vatra-cloud/deploy/vatracloud.service /etc/systemd/system/vatracloud.service
sudo systemctl daemon-reload
sudo systemctl enable --now vatracloud
```

Point router nodes to the public TLS endpoint:
```ini
[Service]
Environment=ROUTEROS_CLOUD_URL=https://cloud.example.com
```

---

## 3. External CGNAT & Soak Qualification Checklist

| # | Qualification Item | Target / Expected Result |
| :- | :--- | :--- |
| 1 | Public domain + TLS (`https://`) | Valid TLS cert; `CloudRelayAgent` connects with `rejectUnauthorized: true` |
| 2 | Separate network / CGNAT (IndiHome/Biznet) | Router connects outbound with zero inbound ports |
| 3 | 4G LTE & Starlink uplinks | Agent connects outbound and maintains heartbeat |
| 4 | Cloud restart while agent `CONNECTED` | Agent enters `RETRY` with backoff and auto-reconnects |
| 5 | WAN IP change / failover | Agent detects stream drop and re-authenticates seamlessly |
| 6 | Device session expired / revoked | Heartbeat `401` or stream close triggers automatic Ed25519 re-auth |
| 7 | Owner & cross-node isolation | Non-admin cannot view or relay to another owner's device (`403` + audit) |
| 8 | Remote CLI timeout & disconnect | Disconnected router returns `503` without hanging control plane |
| 9 | Backup & approved restore lifecycle | Unapproved restore `403`, bad snapshot/passphrase `400`, approved restore `200` |
| 10 | Offline unbind & reclaim | Device unbound while offline resets to `UNCLAIMED` and can be reclaimed |
| 11 | 24–72h soak test | Zero memory leak, zero stuck SSE streams, stable heartbeat & metrics |
