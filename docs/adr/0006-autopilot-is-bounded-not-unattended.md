> Imported studio reference, based on [64c5c8b](https://github.com/phoebus-84/sergio/tree/64c5c8b7a6edf1d5c0b0038a3ed7e0137c1add9e). This is a versioned snapshot, not a live dependency. [Update policy](/site-maintenance#technical-reference-snapshot).

# Autopilot is bounded, not unattended

## Status

Accepted. Its enforcement is partial: see the [harness review](https://github.com/phoebus-84/sergio/blob/64c5c8b7a6edf1d5c0b0038a3ed7e0137c1add9e/docs/harness-review.md).

## Decision

The system supports autopilot, guided, and manual approval policies, with autopilot providing the intended one-prompt path by recording checkpoints without pausing. Autopilot still stops at budget boundaries, material downgrades, missing capabilities, validation failures, edit conflicts, and policy blockers; this preserves independent production without interpreting autonomy as permission to overspend or silently violate the approved deliverable.
