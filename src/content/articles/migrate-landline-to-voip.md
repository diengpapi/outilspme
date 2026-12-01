---
title: "Migrating your landline to VoIP: the steps"
description: "Audit, network prerequisites, switchover plan, pitfalls to avoid: a clear guide to move an SME's telephony to VoIP without cutting service."
lang: en
category: telephonie
type: guide
keyword: "migrate landline to VoIP"
intent: "informationnelle"
pubDate: 2026-12-02
hasAffiliate: true
faq:
  - q: "Does migration cut off the phone during the switchover?"
    a: "Well prepared, no. You set up VoIP in parallel, test, then switch calls over. Keeping the old line active for a few days as backup avoids any interruption while you validate."
  - q: "What internet bandwidth do I need for VoIP?"
    a: "More than raw bandwidth, stability and low latency matter. Each call uses little bandwidth, but quality degrades if the network is saturated or unstable. Plan voice prioritization and a backup link."
  - q: "Can I keep my numbers?"
    a: "Often via porting, but it depends on the operator and country. Check it at the start of the project, as it can take time."
sources:
  - label: "3CX — official site"
    url: "https://www.3cx.com/"
related: []
---

Moving from classic fixed telephony to **VoIP** brings flexibility and features. But a poorly prepared migration can cut service or degrade call quality. Here is a step-by-step method to switch over calmly.

## 1. Audit the existing setup

- **Lines and numbers**: how many, which to keep?
- **Usage**: call volume, peaks, needs (reception, queues, forwarding).
- **Hardware**: phones, modem, cabling.
- **Contracts**: current commitments with the operator.

This inventory avoids surprises and sizes the project.

## 2. Check network prerequisites

VoIP relies on the internet. First, assess:

- **Stability** and **latency** of your connection.
- The ability to **prioritize voice** on your local network.
- A **backup link** (second operator or 4G) with automatic failover.

In Africa, this is the most important step: a perfect solution on an unstable network gives a poor experience.

## 3. Choose the solution and architecture

- A **phone-system software** (cloud or on-premise) connected to a **SIP provider**. Example: <a href="/go/3cx/" rel="sponsored nofollow noopener" target="_blank">3CX</a>.
- The cloud vs on-premise choice is detailed in <a href="/en/telephonie/hosted-pbx-vs-on-premise/">hosted PBX vs on-premise IPBX</a>.

## 4. Prepare number porting

If you want to **keep your numbers**, start the porting process early: it depends on the operator and country, and can take time.

## 5. Switch over without cutting service

1. **Install VoIP in parallel** with the old line.
2. **Test** with a few users (quality, forwarding, IVR).
3. **Train** teams on the apps.
4. **Switch** calls gradually.
5. **Keep the old line** as backup for a few days.
6. **Cancel** the old service once VoIP is validated.

## Pitfalls to avoid

- **Neglecting the network**: the No. 1 cause of poor VoIP experiences.
- **Forgetting porting** until the last minute.
- **Switching all at once** without a test phase.
- **Cancelling the old line too early**.

To choose the solution itself, see <a href="/en/telephonie/best-voip-software-sme/">best VoIP software for SMEs</a>.
