---
title: 'OEE in your MES system: a number you can make decisions on. Where inflated figures come from and how to fix them'
status: 'published'
author:
  name: 'Martin Szerment'
  picture: '/images/1645307189660-I1OD.jpg'
slug: 'oee-you-can-make-decisions-on-where-inflated-figures-come-from-and-how-to-fix-them'
description: 'In a study of 884 machines at 23 companies, 79% of machines reported performance of exactly 100%, because 100% was the default value in the measurement system. We look at five sources of inflated OEE, what a decision based on the wrong number costs, and the calculation rules in an MES system that make the figure defensible in front of the board.'
coverImage: '/images/post-oee-zaufanie/cover-oee-zaufanie-en-v2.png'
lang: 'en'
tags: [{"value":"OEE","label":"OEE"},{"value":"productionEfficiency","label":"Production efficiency"},{"value":"mesSystem","label":"MES System"},{"value":"omniMES","label":"OmniMES"}]
publishedAt: '2026-12-07T08:00:00.000Z'
---

The board compares two lines. Line A runs at 82% OEE, line B at 64%. The decision looks obvious: upgrade line B. A few weeks later someone notices that line A has no ideal cycle time on record, so its performance is always 100%, and every gap in machine data counts as running time. Line B is not worse. It is simply measured more honestly.

This is not a hypothetical. Below we look at where inflated OEE figures come from, what research says about them, and which calculation rules let you put a number from your [MES system](/en/mes-system) in front of the board without footnotes.

## What ISO 22400 says, and what ends up in the MES report

OEE is the product of three factors: availability, performance and quality. The formulas from ISO 22400-2 are restated, among others, in the OPC UA specification for machine tools (OPC Foundation, 2024):

- **Availability** = actual production time (APT) ÷ planned busy time (PBT),
- **Effectiveness** (performance) = planned run time per item (PRI) × produced quantity (PQ) ÷ APT,
- **Quality rate** = good quantity (GQ) ÷ produced quantity (PQ).

The same specification notes that the planned values, busy time and run time per item, usually come from an MES or ERP and not from the machine (OPC Foundation, 2024). That sentence matters. A machine can tell you when it ran and how many parts it counted. It cannot tell you how long it was supposed to run or how many parts it should have made. A person has to enter those two numbers. When nobody does, the system has to assume something. That is why the reliability of OEE depends on the manufacturing execution system (MES), not on the controller alone. How MES shares the work with ERP and APS in a wider [production management system](/en/mes-system#production-management-system) is described on a separate page.

The usual benchmark is 85%. It goes back to Seiichi Nakajima, the father of TPM, whose 1984 book named 90% availability, 95% performance and 99% quality as world class. Vorne, which runs OEE.com, points out that these figures come from 1970s Japan and the automotive industry, and that most plants today sit closer to 60% (OEE.com). Evocon, which collects data from more than 3,500 machines in over 50 countries, puts typical averages at 55–60% and estimates that around 6% of companies reach 85% (Evocon, 2024).

So when a line shows 90% OEE, the first question should not be "how do we keep it there" but "what was this calculated from".

## 884 machines: numbers that looked too good

The clearest illustration comes from a team at Chalmers University of Technology. They analysed raw data from automatic OEE measurement at 23 companies, 884 machines in total (Hedman et al., 2016). Average OEE came out at 65%, the median at 70%. Food and beverage scored highest (74%), other automated discrete production lowest (59%).

What sat underneath the average is more telling:

- **702 of 884 machines (79%) reported performance of exactly 100%.** None of the companies had logged design speed, so performance could not be calculated from cycle times.
- **796 of 884 machines (90%) reported quality of exactly 100%.** Good-part counts per machine were not available.
- **100% was the default value** in the measurement system. The authors state plainly that it is unlikely such a large share of machines ran at full efficiency.
- **Unclassified losses took up about 19% of scheduled production time**, more than half of all recorded loss time. Loss categories were either missing or so poorly described that the time could not be assigned.

![Study of 884 machines at 23 companies: 79% reported 100% performance, 90% reported 100% quality, and unclassified losses made up more than half of recorded loss time](/images/post-oee-zaufanie/study-884-machines-en-v2.png)

The authors draw a conclusion that matters to management. Operators and technicians on the floor may know what hides behind an unexplained loss. For decision makers higher up, who set priorities and approve investments, much of the improvement potential stays hidden when loss causes are not passed on (Hedman et al., 2016).

## Five sources of inflated OEE

### 1. A default value instead of a measurement

A missing ideal cycle time is the most common reason for 100% performance. If the system does not know the planned time per part and still shows performance, it has assumed a value. Usually that value is 100%. Quality works the same way: no scrap reported means zero scrap in the report. OEE then simply mirrors availability, because the other two factors equal one.

### 2. Missing data counted as running time, or as zero

A gateway drops its connection, a PLC restarts, the shop-floor network has a gap. A system that carries the last known state forward will show the machine "running" for the whole outage. A system that fills in zeros will show downtime or zero output. Both are wrong. The only honest answer is that we do not know what the machine was doing during that time, and the day's result is incomplete.

### 3. State meaning guessed from appearance

Machines report states in many ways: codes, words, Boolean values. Someone has to give each state a category: running, unplanned stop, breakdown, planned stop. It is tempting to do this automatically, for example from the colour in the screen configuration or from the name. But colours are chosen for readability, not for accounting. A green energy-meter signal does not mean the machine is producing. The state category has to be set explicitly by a person, and OEE should use that field and nothing else.

### 4. Cycle-time standards faster than reality

When Evocon built its benchmark, it removed every performance score above 100% as a calculation error, and names understated ideal cycle times as the cause (Evocon, 2024). Performance of 112% is not a great shift. It means the standard is wrong, and that machine's OEE cannot be compared with anything. Capping the result at 100% hides the problem just as well as leaving it out.

### 5. Unexplained losses and the wrong planned time

If half of all loss time is tagged "other" or has no reason at all, the loss Pareto shows only part of the picture. The second, less visible problem is the denominator. Planned time comes from the shift calendar. If a machine is set to a 24-hour calendar while the plant runs two shifts, availability drops and OEE is understated. If there is no calendar at all, the result depends on whatever the system assumes as planned time. Either way, the number reflects settings rather than how the line actually performed.

## What a decision based on the wrong number costs

In "The True Cost of Downtime 2024", Siemens estimates that unplanned downtime costs the world's 500 largest companies 11% of revenue, about $1.4 trillion a year. An hour of downtime at a large automotive plant costs $2.3 million, in fast-moving consumer goods $36,000. A large plant averages 25 unplanned downtime incidents and 27 hours of downtime a month (Siemens, 2024). At those stakes, a KPI that points attention at the wrong line costs more than the measurement system itself.

Trust in data is a wider problem than OEE. In a Dun & Bradstreet survey of 2,000 senior supply chain and procurement professionals across five markets, only 36% of manufacturers said they could make informed business decisions with their current data, and 44% had seen AI projects fail because of poor data quality (Dun & Bradstreet, 2025). The Manufacturing Leadership Council reports that only 39% of companies have a process to verify data accuracy and quality, and 79% also use manually entered data (MLC, 2025).

### Worked example: how defaults inflate OEE

This is our own illustrative calculation, not data from a specific plant.

| | Complete data | No cycle-time standard, no scrap reporting |
|---|---|---|
| Availability | 80% | 80% |
| Performance | 85% | 100% (default) |
| Quality | 97% | 100% (default) |
| **OEE** | **66%** | **80%** |

That is a 14-point gap. With incomplete data the line looks close to world class. Calculated honestly, the same line sits in the typical range. If the board compares two lines and only one of them has standards, it is comparing two different measures.

## OEE calculation rules in an MES system that make the number defensible

After reviewing how OmniMES calculates its figures, we adopted a simple rule: a number in the system is either true or absent. In the 5.4.x releases this translates into specific behaviour:

| Situation | What OmniMES does |
|---|---|
| No data from a machine for longer than its "Max. silence time" | "No data" state instead of carrying the last state forward; OEE flagged as "incomplete OEE" |
| Telemetry read error | result marked "unknown", no zeros in summaries; recalculated when data returns |
| Custom event type without a state category | its statuses count as neither running nor downtime until an administrator picks a category; colour is cosmetic only |
| OEE above 100% | a separate "above 100%, check the data" level with a hint about the likely cause, instead of a green "good" |
| Machine with a shift calendar | availability and OEE calculated per ISO 22400 from planned time |
| State-signal values without an assigned status | visible in the "Signal values" diagnostics, with an "Add status" button |

In OmniMES, OEE, availability, operating time and MTBF are calculated in one place, so screens, reports and the AI assistant connected via MCP all show the same values. Changes in each release are on the [changelog](/en/changelog).

The consequence is uncomfortable: once these rules apply, OEE drops on some machines and some days have no result at all. That is good news. The drop shows where standards and signals were missing, and the empty days show where connectivity needs work.

## Barriers and limitations

- **Honest OEE looks worse at first.** Explain this to the board before the change, not after it. Otherwise the drop will be read as the line getting worse.
- **Cycle-time standards take engineering effort.** For a plant with hundreds of part numbers this means weeks of data entry. Start with bottlenecks and high-volume products.
- **Automatic measurement does not fix unexplained losses.** The Chalmers study looked at automatic measurement. The machine measures the stop, but a person usually gives the reason. Without a short, clear reason list and an operator panel at the workstation, the Pareto stays empty.
- **A plant-wide average hides the spread.** Hedman and colleagues found that the OEE distribution was skewed and the average differed from the median. Compare similar machines with each other, not the plant average with the 85% benchmark.
- **OEE is not everything.** Based on a two-year automotive case study, Andersson and Bellgran argue that OEE matters mainly as an improvement tool, used together with productivity measures (Andersson and Bellgran, 2015).
- **Missing data has to be read correctly.** A day flagged "incomplete OEE" is not a system failure. It tells you the communication infrastructure needs attention.

## Where to start

1. **Count machines with performance of exactly 100%.** If that is most of your fleet, the problem is missing standards, not exceptional work.
2. **Check shift calendars.** Every machine in the OEE report should have planned time that matches the real work plan.
3. **Review the downtime reason list.** How much loss time is "other" or has no reason? The list should be short and clear to operators.
4. **Find out what your system does with missing data.** Ask your MES vendor directly: does a connectivity gap count as running, downtime or no data?
5. **Pick one pilot line.** Fill in standards, calendar and reasons, then compare OEE and its components with the previous month.
6. **Show the board the components, not just the result.** Availability, performance and quality separately, plus the number of days with incomplete data.

The Operating time and OEE screen is described in the [OmniMES documentation](https://docs.omnimes.com). If you want to see what your own data looks like after this kind of review, start with a free presentation. The next steps are a pilot on a few machines, followed by a quote and an implementation plan.

## Sources

- Hedman R., Subramaniyan M., Almström P., *Analysis of Critical Factors for Automatic Measurement of OEE*, Procedia CIRP 57 (2016), pp. 128–133, DOI 10.1016/j.procir.2016.11.023 — https://research.chalmers.se/en/publication/246913
- OPC Foundation, *OPC 40501-1 UA for Machine Tools, Annex C: KPI Calculation*, version 1.02.0, 2024 — https://reference.opcfoundation.org/specs/OPC-40501-1/annex-c
- Vorne Industries, *World-Class OEE* — https://oee.com/world-class-oee
- Evocon, *World-Class OEE: Industry Benchmarks from More Than 50 Countries*, 2024 — https://evocon.com/articles/world-class-oee-industry-benchmarks-from-more-than-50-countries/
- Siemens, *The True Cost of Downtime 2024* — https://assets.new.siemens.com/siemens/assets/api/uuid:1b43afb5-2d07-47f7-9eb7-893fe7d0bc59/TCOD-2024_original.pdf
- Dun & Bradstreet, *Manufacturing Pulse Survey 2025: Risk Reset* — https://www.dnb.co.uk/content/dam/web/int/posts/pdf/DnB-Manufacturing-Pulse-Survey-2025_Final.pdf
- Manufacturing Leadership Council, *Survey: Manufacturers See Data, Lack Strategy*, 30.09.2025 — https://manufacturingleadershipcouncil.com/survey-october/
- Andersson C., Bellgran M., *On the complexity of using performance measures*, Journal of Manufacturing Systems 35 (2015), pp. 144–154 — https://lup.lub.lu.se/record/7422418
