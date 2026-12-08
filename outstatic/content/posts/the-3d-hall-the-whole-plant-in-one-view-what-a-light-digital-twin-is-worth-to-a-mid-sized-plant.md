---
title: 'The 3D Hall: the whole plant in one view. What a light digital twin is worth to a mid-sized plant'
status: 'published'
author:
  name: 'Martin Szerment'
  picture: '/images/1645307189660-I1OD.jpg'
slug: 'the-3d-hall-the-whole-plant-in-one-view-what-a-light-digital-twin-is-worth-to-a-mid-sized-plant'
description: 'Large manufacturers spend hundreds of millions of euros on digital twins, while in Poland only 7% of industrial companies use them. We look at the middle ground: a 3D model of the shop floor on which the MES shows machine states, OEE, energy use and hints. What it gives plant managers and the board, what it costs, where its limits are and how to start.'
coverImage: '/images/post-hala-3d/cover-hala-3d-en-v2.png'
lang: 'en'
tags: [{"value":"digitalTwin","label":"Digital Twin"},{"value":"smartFactory","label":"Smart Factory"},{"value":"mesSystem","label":"MES System"},{"value":"omniMES","label":"OmniMES"}]
publishedAt: '2026-11-30T08:00:00.000Z'
---

Monday, 6:10 a.m. The plant manager opens Monitoring: fourteen tiles, three amber, one red. The plasma cutter is down, that much is clear. What is not clear is whether the shot blaster it feeds is now idle as well, or whether the hardening furnace is still heating an empty chamber. Finding out means clicking through three screens or walking the floor.

The 3D Hall in OmniMES shows all of it in one view. It is a three-dimensional model of the shop floor where every machine has a signal tower, a floor outline and a label in the colour of its current state. Above each machine sits today's OEE, and above the model a ranking of the biggest energy consumers. The data comes from the [manufacturing execution system (MES)](/en/mes-system) the plant already runs, so there is no separate system to maintain.

This article looks at how such a view differs from a full digital twin, what it gives a plant manager and the board, what it costs and where its limits are.

<video controls width="100%" preload="metadata" poster="/images/omnimes-hologram-live-en.jpg">
  <source src="/videos/omnimes-hologram-live-en.mp4" type="video/mp4" />
  Your browser does not support HTML5 video.
</video>

## The full digital twin: for those building new halls

Digital twins usually make the news through large projects. BMW planned its Debrecen plant entirely in virtual form more than two years before production started, and since 2020 has scanned over 7 million m² of production halls (BMW Group, 2023). BMW planners now work on twins of more than 30 plants. A virtual collision check takes 3 days instead of almost 4 weeks, and the group expects production planning costs to fall by up to 30% (BMW Group, 2025). Mercedes-Benz built a complete digital model of a hall in Kecskemét and puts its investment in the Rastatt plant, described on the same page, at a "low three-digit million euro" figure (Mercedes-Benz, 2023). PepsiCo and Siemens report 20% higher throughput at a Gatorade plant within three months (Siemens, 2026).

Most of these figures are the companies' own claims and forecasts rather than independent measurements. They do show what a full twin is for: designing and rebuilding halls, validating new products and planning capital spending. It needs scans, detailed CAD models, physics simulation and a team to keep it all up to date.

The market is growing fast. MarketsandMarkets puts it at USD 21.1 billion in 2025 and USD 149.8 billion in 2030 (MarketsandMarkets, 2025). Mid-sized plants are a long way from those projects, though. In the ABB Trends 2026/2027 survey, 7% of industrial companies in Poland use digital twins, and the main barrier to investment is budget, cited by 50% (ITwiz, 2026).

## What a plant needs day to day

A 2026 survey by Brightly and Siemens shows what companies expect from a twin. The most common benefit, named by 60%, is easier visualisation and tracking of asset performance. Less downtime came up in 34% of answers. As a barrier, 44% named data consistency across systems (Siemens, 2026).

That is a good description of a mid-sized plant's needs. A shift lead is not designing a new hall. They want to know within seconds what is down, since when, whether it is blocking the next stations and where energy is leaking. That data is usually already in the MES, just spread over several screens.

Time matters too. Siemens' "True Cost of Downtime 2024" report says a large plant averages 25 unplanned stoppages and 27 hours of downtime a month, down from 42 stoppages and 39 hours in 2019. The world's largest companies lose about 11% of revenue to unplanned downtime (Siemens, 2024). Every minute between a breakdown and the response costs money.

## A light twin: a hall model plus MES data

The 3D Hall does not simulate physics and does not replace hall design in CAD. It does one thing: it shows MES data where the machine actually stands.

| | Full digital twin | 3D Hall in the MES |
|---|---|---|
| Main use | designing and rebuilding halls, product validation | day-to-day production management |
| Model | scans, detailed CAD | a .glb file or shapes from the AI assistant |
| Data | separate integration, often a separate data model | the same states, OEE and readings as Monitoring |
| Simulation | physics, robotics, logistics | material flow: cycle times and buffers |
| Maintained by | an engineering team and a vendor | the MES administrator |
| Entry cost | millions of euros in large groups | a feature of a system the plant already has |

### What you see at a glance

- **Hall indicators.** Above the model: live signals, machines running, stoppages, breakdowns and OEE for the whole hall today, weighted by planned time.
- **Each machine's state.** Signal tower, floor outline and label in the state colour, using the same rules as Monitoring and the Planogram. Missing signals have their own "No data" state, so a machine without data is never shown as stopped.
- **Today's OEE.** A badge above each machine: green from 85%, amber from 60% to 85%, red below 60%. It is calculated the same way as in the Work time and OEE module and refreshed every 15 minutes.
- **Machine card.** A click zooms in and opens the card: readings, OEE split into availability, performance and quality for today and yesterday, the number of breakdowns and stoppages over 7 days, MTBF and MTTR.
- **Hints.** Rule-based suggestions from the last 7 days of data: a stoppage longer than usual, a machine idle because the upstream station is not feeding it, a reading outside its normal range, power drawn while stopped. The hints do not predict the future; they describe what is already happening, and each one can be checked in the data.

### Energy on the model

A bar above the model shows the biggest consumers of electricity, water, gas, compressed air or heat over the last 24 hours, 7 days or 30 days: the total and the top three consumers with their share. Clicking a consumer zooms to the machine.

This matters both in practice and on paper. ISO 50001 requires an organisation to identify its significant energy uses (SEUs), monitor them continuously and know who influences their consumption (LBNL, 50001 Ready). Directive (EU) 2023/1791 requires companies using more than 85 TJ a year to have a certified energy management system by 11 October 2027 (DNV). A consumer ranking on a hall model will not replace an energy audit. What it does show every day is whether the SEU list from the audit still matches what happens on the floor. In the ABB survey, 68% of industrial companies in Poland see energy prices as a threat to profitability (ABB, 2026).

### Flow simulation with no risk to production

The same model has a simulation mode. It shows how material moves through the lines: throughput in pieces per hour, finished goods, work in progress and the bottleneck. You change the cycle time or buffer size at a station and see the effect straight away. One button runs a whole shift.

![The 3D Hall in simulation mode: throughput, finished goods and the bottleneck at the top, stations with cycle time, utilisation and queue on the right](/images/omnimes-hologram-simulation-en.jpg)

It is no substitute for discrete-event simulation software. It is enough for the questions that come up in daily meetings: what a second buffer before the paint shop would do, or whether a shorter cycle on the saw changes anything if packing is the bottleneck.

## Where the hall model comes from

The biggest worry in projects like this is the model: who builds it and how long it takes. OmniMES offers two routes.

![From a file to a live hall in three steps: a model from a .glb file or the AI assistant, linking model parts to machines in the OmniMES structure, and the live view with state, OEE, readings and utility use](/images/post-hala-3d/hala-3d-kroki-en-v2.png)

**A .glb file.** The hall is imported from a glTF 2.0 file (up to 48 MB) exported from CAD, from Blender or supplied by the machine maker. glTF 2.0 is an open, royalty-free standard, ISO/IEC 12113:2022, designed for efficient transmission and loading of 3D scenes (Khronos Group, 2022). Khronos and the Alliance for OpenUSD have agreed on a split of roles: OpenUSD for authoring scenes, glTF for delivering them, including in the browser (Linux Foundation, 2023). The model can also be exported back to .glb, for example for fixes in Blender.

**The AI assistant.** If the plant has no model, an AI assistant connected to OmniMES over MCP assembles the hall from ready-made machine and equipment shapes based on the plant structure.

Either way, the parts of the model have to be linked to machines in the OmniMES structure: by clicking on the model, automatically by name, or through the assistant. Every change saves a model version you can go back to. The model does not need to be perfect. Every machine just needs its own part of it.

## Example: what faster information can be worth

The following is our own worked example, not a deployment result. Plug in your plant's numbers.

- The plant has 20 unplanned stoppages a month, fewer than the large-plant average of 25 in the Siemens report.
- With the whole hall on a screen in the supervisors' office, the response starts on average 5 minutes earlier.
- An hour of line downtime costs the plant EUR 1,000 in lost margin, overtime and late-delivery penalties.

20 stoppages × 5 minutes = 100 minutes a month, or roughly EUR 1,700 a month and EUR 20,000 a year. Then there is energy. If the consumer ranking reveals a furnace holding temperature over the weekend with nothing in it, a change in the shutdown routine alone often saves more than the faster response to breakdowns.

The calculation is deliberately conservative. It does not assume the plant will stop having breakdowns, only that it will learn about them sooner and see their knock-on effects faster.

## Barriers and limits

- **Data quality decides everything.** A 3D model shows only what the MES receives from the machines. A machine without a state signal will have no OEE and no hints, and without performance standards OEE is unreliable. Clean up the data first, then visualise it.
- **The model needs upkeep.** Moving a machine or adding a line means updating the model. It is usually a quick fix rather than a project, but someone has to remember it.
- **Hints are rules, not predictions.** They describe current and recent events. Predicting breakdowns ahead of time needs models trained on months of history with recorded causes.
- **The simulation is simplified.** It handles cycle times, buffers and flow. It does not model physics, ergonomics or forklift traffic the way specialist simulation tools do.
- **The full twin has its place.** For designing a new hall or rebuilding a line worth tens of millions, a light model is not enough. It can be a good first step and a test of data quality.
- **The view has to be where decisions are made.** A 3D Hall on the laptop of a manager who is not on site changes nothing. It works on a screen in the supervisors' office or by the line, in full-screen mode.

## How to start

1. **Check the state signals.** Every machine that should appear on the model must send a running and stopped signal. In OmniMES you can see this in Monitoring.
2. **Pick one hall.** Ideally the one with the most stoppages or the highest energy use.
3. **Do not wait for a perfect model.** A .glb file, if you have one, or shapes from the AI assistant will do. Architectural detail is not needed.
4. **Tag your utility meters.** Without them there is no ranking of energy consumers.
5. **Put a screen on the floor.** After a month, compare response times to breakdowns and off-production energy use with the month before.

The 3D Hall is part of OmniMES. Changes in each version are listed in the [changelog](/en/changelog).

## Sources

- BMW Group, *Virtual production under way in future plant Debrecen*, 21.03.2023 — https://newsroom.bmwgroup.com/global/bmw-group-at-nvidia-gtc-virtual-production-under-way-in-future-plant-debrecen
- BMW Group, *BMW Group scales Virtual Factory*, 11.06.2025 — https://newsroom.bmwgroup.com/global/bmw-group-scales-virtual-factory
- Mercedes-Benz Group, *Digital First* — https://group.mercedes-benz.com/company/production/production-network/digital-first.html
- Siemens, *PepsiCo reimagines supply chain performance through digital twins and AI*, 14.01.2026 — https://blogs.sw.siemens.com/digital-logistics/2026/01/14/pepsico-reimagines-supply-chain-performance-through-digital-twins-and-ai-with-siemens/
- MarketsandMarkets, *Digital Twin Market*, 2025 — https://www.marketsandmarkets.com/PressReleases/digital-twin.asp
- ITwiz, coverage of the ABB Trends 2026/2027 survey (in Polish), 8.10.2026 — https://itwiz.pl/?p=75331
- ABB, *ABB Trends* leaflet (in Polish), 2026 — https://resources.news.e.abb.com/attachments/published/136188/pl-PL/7262D992786D/ABB_Trends_-_ulotka.pdf
- Siemens and Brightly, *Digital Transformation Report 2026* — https://www.assetmanagement.siemens.com/sites/default/files/file/2026-07/Digital-Transformation-Report-2026-Siemens.pdf
- Siemens, *The True Cost of Downtime 2024* — https://assets.new.siemens.com/siemens/assets/api/uuid:1b43afb5-2d07-47f7-9eb7-893fe7d0bc59/TCOD-2024_original.pdf
- Khronos Group, *glTF 2.0 released as an ISO/IEC International Standard*, 4.08.2022 — https://www.khronos.org/news/press/khronos-gltf-2.0-released-as-an-iso-iec-international-Standard
- Linux Foundation, *Alliance for OpenUSD unveils roadmap for core USD specification*, 12.12.2023 — https://www.linuxfoundation.org/press/alliance-for-openusd-unveils-roadmap-for-core-usd-specification
- LBNL, *50001 Ready Navigator: Significant energy uses* — https://navigator.canada.lbl.gov/guidance/task/9
- DNV, *EU Directive 2023/1791 on energy efficiency and ISO 50001* — https://www.dnv.com/assurance/Management-Systems/eu-directive-2023-1791-energy-efficiency-iso-50001/
