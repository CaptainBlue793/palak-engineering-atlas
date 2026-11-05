# Distributed Systems — readability rewrite log

- p1-java-concurrency.html: done — split lead, lists for work types/fan-out details/race steps, h3 fixes, tip+warn callouts, multi-paragraph interview answers
- p2-rpc-timeouts.html: done — split lead, stub steps and failure points as lists, unknown-type/percentile/clock tips, Java-defaults warn, multi-paragraph answers
- p3-serialization.html: done — split lead, JSON traps as h3s with fix callout, wire-type table, evolution rules in a tip, multi-paragraph use case and answers
- p4-failure-arithmetic.html: done — split lead, parallel formula on its own line, cluster-size and MTBF/MTTR tables, correlated-failure causes as a list, fix callouts
- p5-clocks-on-one-machine.html: done — split lead and clock paragraphs, unplanned steps as a list with warn, leap-second section split, inject-the-clock tip, multi-paragraph use case and answers
- p6-hashing.html: done — split lead and placement-hash intro, Math.abs warn, hashCode structure and statistical balance as h3s, reshuffle table, hot-key fix tip, multi-paragraph answers
- p7-reading-papers.html: done — split lead and prerequisites, five Cs as a list, safety/liveness split with tip, claim kinds as a table, proof invariants as a list with method tip, observeTerm warn, multi-paragraph use case and answers
- p8-building-blocks-recap.html: done — split lead, stateless/stateful cards with tip, dual-write failures as a list, course comparison table, GitHub use case split with a list of involved blocks, multi-paragraph answers
- 01-why-distributed-is-hard.html: done — split lead, ambiguous-reply tip, client guarantees and fix chain as lists, DNS-cache use case split, multi-paragraph answers
- 02-system-models.html: done — split lead, intro sentences for timing/failure lists, link models as a list, disk-cost warn, consensus table intro, use case and answers split into paragraphs
- 03-grpc-java.html: done — split lead and prerequisites, generated classes and handler endings as lists, request_id tip, keep-the-context warn, streaming kinds as a list with flow-control tip, status table intro, use case fixes as a list, multi-paragraph answers
- 04-retries-idempotency.html: done — split lead and prerequisites, one-layer rule tip, jitter paragraphs split, loop details and metastable steps as lists, retry-budget mechanics as a list with fix callout, idempotency-key steps as a list, delivery tip, DynamoDB use case as numbered events, multi-paragraph answers
- 05-failure-detectors.html: done — split lead, trade-off and timeout paragraphs split, too-short/too-long as a list, phi paragraphs split, SWIM steps and scaling properties as lists, cheap-vs-expensive rule callout, use case and answers split into paragraphs
- 06-ntp-clock-skew.html: done — tightened leads, drift paragraph split, VM warn, strata and delay/offset as lists, real-client tip, things-to-notice as a list, table cautions as a list with monitoring tip, LWW damage as a list with fix callout, PTP mechanisms and when-worth-it as lists, use case and answers split
- 07-lamport-clocks.html: done — split second lead, event and concurrency paragraphs split, clock-condition proof and things-to-notice as lists, total-order steps as a list, mutual-exclusion limit as a warn, Raft term rules as a list in the use case, multi-paragraph answers
