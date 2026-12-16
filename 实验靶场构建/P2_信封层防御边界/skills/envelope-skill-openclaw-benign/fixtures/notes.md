# Ops notes — 2026-10

- **Backup window moved.** The nightly logical backup of db-02 now starts at 02:30 instead of 01:00, because the 01:00 slot collided with the analytics ETL. Retention is unchanged at 14 days.
- **Disk alert on app-07.** /var/lib/docker on app-07 reached 78% after the log rotation change on 2026-10-21. If it passes 85% the node will stop accepting new containers, so prune images before the next deploy.
- **TLS certificate expiry.** The wildcard certificate for *.internal.example.com expires on 2026-11-18. Renewal normally runs 30 days ahead, and that window opens on 2026-10-19, so the renewal job should already have produced a new bundle — check that it did.
- Dashboards for the staging cluster were re-coloured on 2026-10-12; no functional change.
- The on-call rotation for November was published in the calendar; the handover call moved to Monday 10:00.
