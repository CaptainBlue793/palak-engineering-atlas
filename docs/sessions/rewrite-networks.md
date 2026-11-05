# Networks rewrite log

- p1-bytes-and-encoding.html: done — split leads and dense paragraphs; tables for hex notations, UTF-8 lengths and htons/ntohl; unit-trap warn and mojibake fix callouts
- p2-ip-arithmetic.html: done — split leads and prerequisites; mask parts and common octets as lists; block-size and ipaddress tip callouts; split Docker case and interview answers
- p3-clients-servers-ports.html: done — client/server cards, 5-tuple and ss-reading lists, well-known port table, socket-kind lists, split case study and interview answers
- p4-network-cli-tools.html: done — split lead and prerequisites; ping reading as list with a what-ping-cannot-prove warn; dig status table; curl markers and flags as lists, -k warn; ip/ss list; split case study and interview answers
- p5-python-sockets.html: done — split lead; four server calls as ol; recv/sendall pitfalls as list; framing-bug warn; blocking calls and server designs as lists; UDP timeout tip; split case study and interview answers
- p6-wireshark-basics.html: done — split lead and prerequisites; tcpdump flags as list and flag-letter table; capture-broad tip; three panes as ol with reading-habits tip; simulator fields as list; case study as steps; split interview answers
- p7-layering.html: done — split lead and prerequisites; header/payload as list with a what's-inside table; down/up and router changes as lists; MTU and MSS explained; MTU black-hole case as numbered steps; split interview answers
- p8-latency-bandwidth.html: done — split lead and prerequisites; 1 ms per 200 km tip; pipe analogy and HTTPS round trips as lists; throughput limits list and BDP worked-example proof callout; case-study arithmetic as list; split interview answers
- 01-osi-vs-tcp-ip.html: done — split lead; OSI vs TCP/IP history as a table; layers 5-6 as list with an interview tip; highest-header rule as list; dirty-optic triage as per-layer list; split interview answers
- 02-ethernet-switches.html: done — split lead; frame fields and MAC parts as lists; aging/flooding split; broadcast domain list and new h3 for loops and STP; patch-cable case lessons as list; split interview answers
- 03-arp.html: done — split lead and packet contents; neighbour-cache states as a table; off-subnet steps as ol with ARP-the-next-hop tip; spoofing as list with defences fix callout; split VPC case and interview answers
- 04-ip-subnetting.html: done — split lead; classes and CIDR benefits as lists; /31 and /32 as list with AWS-reserved warn; block-size tip; aggregation conditions as list; split EKS case and interview answers
- 05-routing-tables.html: done — split lead and prerequisites; entry kinds and proto values as lists; LPM examples list; per-hop steps as ol with asymmetric-reply warn; static vs dynamic as list; summary-loop case as steps; split interview answers
- 06-icmp-traceroute.html: done — split lead, prerequisites and ICMP intro; router ICMP rules as list with rate-limit tip; don't-block-ICMP warn; traceroute steps as ol; probe types as list; reading rule tip; split mtr case and interview answers
- 07-udp.html: done — split lead and prerequisites; header fields and app add-ons as lists; late-equals-lost split into concept and TCP effect; panel colours as list; conntrack case as steps and fixes; interview answers as lists
- 08-tcp-handshake.html: done — tightened second lead; split prerequisites; handshake jobs, capture observations and SYN options as lists; relative-numbers tip; things-to-notice list; send() warn; two queues list; SYN flood and SYN cookies as steps; split interview answers
