---
title: 'Connecting ERP to your MES system: units, increments and due dates. Where parts go missing between plan and shop floor'
status: 'published'
author:
  name: 'Martin Szerment'
  picture: '/images/1645307189660-I1OD.jpg'
slug: 'connecting-erp-to-a-mes-system-units-increments-and-due-dates'
description: 'ERP software runs in 57.6% of EU manufacturers and 41.3% of Polish ones (Eurostat, 2025), but on its own it cannot see the shop floor. How to connect ERP to a MES system so that units, quantities and due dates agree, what goes wrong most often, and where to start.'
coverImage: '/images/post-integracja-erp-mes/cover-integracja-erp-mes-en.png'
lang: 'en'
tags: [{"value":"mesSystem","label":"MES System"},{"value":"productionEfficiency","label":"Production efficiency"},{"value":"omniMES","label":"OmniMES"}]
publishedAt: '2026-12-28T08:00:00.000Z'
---

A planner releases an order for 500 packs in the ERP. The shop-floor software reads the number, ignores the unit and shows the operator 500 pieces. The line finishes before noon, the order is marked complete, and the warehouse is left waiting for 5,500 pieces nobody made. A pack holds 12 pieces, so the order was really for 6,000.

Neither system broke. The error sits at the seam between them, in the unwritten agreement about what the number means. This article covers how to connect ERP to the shop floor through a [MES system](/en/mes-system), where quantities and due dates drift apart, and how to test the link before it starts posting production.

## What ERP does and what the MES does

ERP plans resources, handles customer orders and settles costs. A manufacturing execution system (MES) takes the order through machines and shifts and records what actually happened: good parts, scrap, run time, stops. Together with scheduling (APS) they form a [production management system](/en/mes-system#production-management-system), and each part owns a different piece of the truth about an order.

The ISA-95 standard, also published as IEC 62264, sets out the split: MES at Level 3, ERP at Level 4. The OPC Foundation's summary of the standard points to a difference that is easy to miss. The two levels do not mean the same thing by "real time". At Level 3 it means information available a few seconds after something happens on the floor. At Level 4 it means daily, or within a few hours of the end of a shift (OPC Foundation, OPC 10030).

So integration has to reconcile two rhythms. The goal is not to push every machine pulse into the ERP. It is to agree which shop-floor facts become a booking, and when.

## How many manufacturers run an ERP

Eurostat's 2025 figures put ERP use at 57.6% of manufacturing enterprises across the EU and 41.3% in Poland, counting firms with at least 10 persons employed. In metals and metal products the figures are 59.6% and 37.8%.

![Share of enterprises with 10 or more persons employed using ERP, 2025: all manufacturing Poland 41.3%, EU 57.6%; food, drink and tobacco 37.2% and 45.1%; rubber, plastics and non-metallic minerals 46.9% and 62.6%; metals and metal products 37.8% and 59.6%; machinery and equipment 56.9% and 74.0%; vehicles and transport equipment 53.2% and 68.3% (Eurostat)](/images/post-integracja-erp-mes/erp-in-manufacturing-2025-en.png)

Company size matters more than country. Across all surveyed sectors, 88.7% of large EU enterprises (250 or more people) use ERP, against 41.1% of small ones with 10 to 49 people. Poland shows a wider spread: 94.1% and 31.9% (Eurostat, 2025).

That makes two different jobs. A large plant already has an ERP and needs to connect it to the floor. A small company often runs on a spreadsheet or a simple trading package, and needs an integration that will accept a plain file.

## Four places where parts go missing

### 1. The unit nobody sent

ERP counts packs, pallets or tonnes. Machines count cycles and pieces. A conversion factor has to exist, and it has to live in exactly one place.

A standard message format will not do this for you. B2MML, the XML implementation of ISA-95 maintained by MESA International, defines a `QuantityValueType` with a quantity and a unit of measure. In the schema, though, `UnitOfMeasure` carries `minOccurs="0"`, which makes it optional. A quantity with no unit passes validation and counts as a well-formed message (MESA International, B2MML-Common schema).

Buying both systems from one vendor is no guarantee either. An SAP knowledge base article describes a unit of measure that does not convert when a planned order is transferred to SAP Manufacturing Execution, so the system reports a component quantity mismatch between the two sides (SAP, KBA 3618252). That is the good outcome, because someone sees the error. The bad one is a system that quietly gives an unknown unit a factor of 1.

The most instructive case comes from outside manufacturing. NASA lost the Mars Climate Orbiter in September 1999 because one program reported thruster impulse in pound-seconds while another expected newton-seconds. The effect of the thrusters on the trajectory was underestimated by a factor of 4.45. The interface specification named the correct unit. It was not followed, and the project's checks did not catch it (NASA, 1999).

### 2. A running total read as an increment

A line reports three times during a shift: 400, 900 and 1,500 pieces. Those are running totals, so 1,500 pieces were made. If the ERP treats each report as a new receipt, it books 400 + 900 + 1,500, or 2,800. The opposite mistake understates output: read the increments 400, 500 and 600 as totals and the ERP ends up with 600.

Either reporting style works as long as both sides read it the same way. A report should therefore state what it contains, and ideally carry both numbers. The ERP books the increment and uses the total to check that nothing was lost.

Multi-stage routings need one more decision. A part that is cut, welded and painted must not reach finished goods three times. The finished-goods increment should come from the last operation only.

### 3. The same report, twice

Plant networks drop. The MES sends a report, the ERP books it, and the acknowledgement never makes it back. The sender tries again and the same batch enters stock a second time.

This is ordinary system behaviour, not a freak event. The MQTT 5.0 specification says so plainly about its "at least once" mode: messages are assured to arrive, but duplicates can occur (OASIS, 2019). Gregor Hohpe and Bobby Woolf call the remedy an "idempotent receiver", where a message has the same effect whether it arrives once or several times. The simplest way there is to recognise repeats, for example by a fixed message ID (Enterprise Integration Patterns).

### 4. An hour that depends on the time zone

Every few minutes the MES asks the ERP for orders changed since the last sync. If one side stores local time and the other UTC, a plant on Central European Time is asking about a moment one hour in the future in winter, and two in summer. Poll more often than once an hour and no change ever comes through. The log, meanwhile, shows a tidy row of successful, empty responses.

Seconds have the same trap. Two changes saved within the same second are easily mistaken for one. We fixed exactly that in OmniMES 5.6: a forecast change saved in the same second as a delay report is no longer skipped.

## What a mistake costs: one example, two cases

A worked example, not data from a real plant. The ERP order is for 500 packs of 12. The MES reads it correctly, makes 6,000 pieces and reports "6000" with no unit. The ERP books 6,000 packs, which is 72,000 pieces. Material planning sees a full warehouse and holds the next order, sales promises stock that does not exist, and the gap surfaces at the next stocktake.

Records do drift away from shelves. Nicole DeHoratius and Ananth Raman examined nearly 370,000 inventory records from 37 stores of one retailer and found 65% of them inaccurate (*Management Science*, 2008). That is retail, so the percentage should not be carried over to a factory. The lesson travels better: a stock figure nobody checks will drift.

The second case is about ERP itself. Revlon launched a new ERP system in the United States in February 2018. The change disrupted production and shipments at its plant in Oxford, North Carolina. The company put unfulfilled shipments at about USD 64 million of net sales, plus USD 53.6 million in incremental charges. By the end of 2018 the plant was back at its earlier operating level (Revlon, Form 10-K for 2018). The filing does not blame the shop-floor interface. It does show the price of getting it wrong in a system that orders and shipments depend on.

## Who does it: a mid-sized maker of roller shutters

A useful case was described by Janusz Mleczko of the Akademia Techniczno-Humanistyczna in Bielsko-Biała in the Polish journal *Pomiary Automatyka Robotyka* (2/2011). A mid-sized company makes external roller shutters to size, in many configurations. Orders arrive through a B2B portal, the ERP generates the product structure and routing, and the MES passes the data to the line.

The return path is the interesting part. The machine can report a finished shutter curtain by itself, but a worker confirms it on a touchscreen so that non-conformities are caught. Only then is a label printed with the order line number and the order status updated. The author describes the solution as used in prototype production and gives no measured savings.

The arrangement still holds up. The machine supplies the number, a person confirms what it means, and the ERP receives a fact rather than a guess.

## How a MES system should talk to ERP

Seven rules follow from these cases. Ask any vendor about them:

1. **An unknown unit stops the line item.** The system raises an error and never assumes a factor of 1.
2. **An order remembers the conversion factor it arrived with.** A later configuration change does not rewrite orders in progress.
3. **A report carries the total, the increment and the ERP unit.**
4. **Every report has a fixed ID.** A retry does not create a second document.
5. **A correction is a difference, not an overwrite.** It leaves a trail: who, when, from what value to what value.
6. **Change times are compared in one time zone**, with a margin for changes saved just before the sync.
7. **ERP also gets a completion forecast.** Sales hears about a delay before the due date passes.

This is how ERP integration works in released versions of OmniMES, as listed in the [changelog](/en/changelog). Since version 5.5, reports carry the quantity increment with the ERP unit, units and conversion factors are explicit instead of guessed, and order sync compares times in UTC. A line item in an unlisted unit is rejected and appears in a list of units that lack a factor. Each sync reaches back 10 minutes before the last successful one and skips items that arrive again unchanged. Correcting a report sends the difference to the ERP, and a delay report is raised when the forecast end passes the plan by a set threshold, 30 minutes by default.

Orders can come in through an API, by scheduled polling or from a CSV, JSON or XML file. Files matter for smaller companies whose software offers no API. The [ERP integration documentation](https://docs.omnimes.com/doc/erp-integrations-SgFWXq7EGh) has the details.

## Barriers and limits

- **Integration does not repair master data.** With outdated time standards and product structures, the wrong numbers simply arrive faster.
- **Every ERP is a little different.** Plants have their own fields, statuses and add-ons. A ready-made mapping template saves work but still needs testing on real orders, which is why we quote no "typical" project length here.
- **Two-way updates need a data owner.** If both the planner in the ERP and the supervisor on the floor can change the quantity of a released order, one of them has to win.
- **Automatic posting speeds up mistakes too.** A badly set piece counter reaches stock in minutes instead of at the end of a shift. Early on, a person should review reports before they are booked.
- **A connection widens the attack surface.** The technical account in the ERP should have only the rights it needs, and its access key should be replaceable without stopping production.
- **Not everyone needs full integration.** With a handful of orders a week, one file import a day may be enough.

## Where to start

1. **List your units.** Take the units used in orders over the last 30 days and write down the factor to pieces. Settle the ones people argue about first.
2. **Name an owner for each field.** For quantity, due date, status and scrap, record which system is right when they disagree.
3. **One product, one line, one direction.** Begin with orders from ERP to MES. For the first days, only compare production reports with the existing shift report, without posting them.
4. **Test the awkward cases.** Send the same report twice, an order in an unknown unit, a downward correction, a change saved just before the sync. Pull the network cable mid-send.
5. **Reconcile every week.** Compare good parts in the MES with ERP receipts for completed orders. The difference should be zero or have a named cause.
6. **Only then switch on automatic posting** and add more lines.

Step five matters most, because it is the only one that shows whether the rest is working. If a difference keeps appearing and nobody can explain it, it is too early to extend the integration.

Would you like to see an order travel from ERP through the shop floor and return as a report with a unit, an increment and a forecast? Book a free OmniMES presentation on demo data.

## Sources

- Eurostat, *Integration of internal processes by NACE Rev. 2 activity* (dataset isoc_eb_iipn2, indicator E_ERP1, updated 10 December 2026) — https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_iipn2/default/table?lang=en
- Eurostat, *Integration of internal processes by size class of enterprise* (dataset isoc_eb_iip) — https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_iip/default/table?lang=en
- Eurostat, *Larger enterprises used more e-business apps in 2025*, 20 May 2026 — https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260520-1
- OPC Foundation, *OPC 10030: ISA-95 Common Object Model*, section 4.2 — https://reference.opcfoundation.org/specs/OPC-10030/4.2
- MESA International, *B2MML-BatchML*, B2MML-Common.xsd schema — https://github.com/MESAInternational/B2MML-BatchML
- SAP, KBA 3618252, *UOM not converting when planned order transferred to MES* (public preview) — https://userapps.support.sap.com/sap/support/knowledge/en/3618252
- NASA, *Mars Climate Orbiter Mishap Investigation Board Phase I Report*, 1999 — https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf
- OASIS, *MQTT Version 5.0* — https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html
- G. Hohpe, B. Woolf, *Enterprise Integration Patterns: Idempotent Receiver* — https://www.enterpriseintegrationpatterns.com/patterns/messaging/IdempotentReceiver.html
- N. DeHoratius, A. Raman, *Inventory Record Inaccuracy: An Empirical Analysis*, Management Science 54(4), 2008 — https://ideas.repec.org/a/inm/ormnsc/v54y2008i4p627-641.html
- Revlon, *Form 10-K* for 2018 — https://www.sec.gov/Archives/edgar/data/887921/000088792119000004/rev201810-k.htm
- J. Mleczko, *Control of non-waste manufacturing of configurable products – a case study of MES and ERP integration* (in Polish), Pomiary Automatyka Robotyka 2/2011 — https://par.pl/content/download/14074/170951/file/07.pdf
- OmniMES, *Changelog* (versions 5.0, 5.5 and 5.6) — https://www.omnimes.com/en/changelog
- OmniMES, *ERP integrations* (documentation) — https://docs.omnimes.com/doc/erp-integrations-SgFWXq7EGh
