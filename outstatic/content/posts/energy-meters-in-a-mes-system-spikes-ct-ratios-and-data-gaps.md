---
title: 'Energy meters in your MES system: spikes, CT ratios and data gaps. Where false kilowatt-hours come from'
status: 'published'
author:
  name: 'Martin Szerment'
  picture: '/images/1645307189660-I1OD.jpg'
slug: 'energy-meters-in-a-mes-system-spikes-ct-ratios-and-data-gaps'
description: 'A current transformer entered as 400:5 instead of 800:5 halves the recorded usage (TESCO, 2018), and a gap in readings comes back as one huge spike. How a MES system should check energy meter data before it reaches order costs, EnPIs and reports, and where to start cleaning it up.'
coverImage: '/images/post-liczniki-energii/cover-liczniki-energii-en.png'
lang: 'en'
tags: [{"value":"omniEnergy","label":"OmniEnergy"},{"value":"ems","label":"EMS"},{"value":"mesSystem","label":"MES System"},{"value":"omniMES","label":"OmniMES"}]
publishedAt: '2026-12-21T08:00:00.000Z'
---

At 11:40 pm the gateway in the compressor room loses its connection. It comes back at 5:50 am. The energy meter keeps counting the whole time, so the first reading after the outage carries six hours of consumption. If the software books that entire difference to the 5–6 am slot, the report shows a night with no usage and a morning demand peak that never happened. The energy manager goes hunting for the cause of the peak, and the night shift's energy cost drops to zero.

Nothing is wrong with the meter. It worked fine. The error appears where raw readings turn into kilowatt-hours assigned to a machine, a shift and a production order. This article looks at how a [MES system](/en/mes-system) should handle energy meter data, where false kilowatt-hours come from, and what to fix before those numbers drive investment decisions.

## Why energy meter data belongs in a MES

A manufacturing execution system (MES) collects machine data in real time and ties it to orders, shifts and operators. Add energy meters and it answers questions the supplier's invoice cannot: how much energy a specific order used, which line has the worst kWh per unit, what an idle hour with drives still powered actually costs. The MES is one layer of a wider [production management system](/en/mes-system#production-management-system): ERP plans resources and books costs, APS builds the schedule, and the MES supplies the facts from the shop floor. Meter data flows through the MES into ERP cost accounting and into the EnPIs of the energy management system.

So every wrong kilowatt-hour has a price tag. According to Eurostat, non-household consumers using 500 to 1,999 MWh a year paid EUR 0.1800 per kWh on average in the EU in the first half of 2026, excluding VAT and recoverable taxes. In Poland the figure was EUR 0.2070. Poland also had the highest share of non-recoverable taxes and levies for this group, at 39.0% of the price (Eurostat, 2026).

![Electricity prices for non-household consumers using 500–1,999 MWh a year, EUR/kWh excluding VAT: Poland 0.1995 in H1 2025, 0.1935 in H2 2025 and 0.2070 in H1 2026; EU average 0.1903, 0.1837 and 0.1800 (Eurostat)](/images/post-liczniki-energii/industrial-electricity-prices-en.png)

At these prices, a gap of a few hundred megawatt-hours between what the system shows and what a department actually used means tens of thousands of euros of misallocated cost.

## Utilities solved this long ago: VEE rules

Utilities have billed customers from meter readings for decades, and they wrote down long ago how to check data before it reaches an invoice. The rule set is called VEE: validation, editing and estimation. A good public example is the interval data rules drawn up in California for meter data management agents in the state's electricity market, published by the California Public Utilities Commission (CPUC).

The CPUC rules sort data into four categories. Raw data has not been through VEE. Valid data has passed every required check. Verified data failed at least one check but was confirmed to represent actual usage. Estimated data was calculated by standard rules because the raw data was not valid. The required checks include:

- **time tolerance**: the meter clock may drift no more than 3 minutes from the time standard, otherwise it must be corrected;
- **sum check**: the interval data must match the meter register over the same period, within two meter multipliers, where the multiplier is the current transformer ratio times the voltage transformer ratio;
- **spike check**: for each day, compare the highest and the third-highest peak; if the difference exceeds 1.8 times the third-highest peak, the interval fails;
- **pulse overflow and test mode**: intervals with a pulse overflow must be estimated and the meter sent for testing.

Estimation follows rules too. Gaps of two hours or less are filled by linear interpolation. Longer gaps use the average of reference days, ideally the three closest matching weekdays, drawn from data no older than 90 days. Estimated intervals may not be used to estimate others. For every estimated interval, the algorithm used must be recorded (CPUC, *CA Interval VEE Rules*).

The lesson worth taking is not any particular threshold. It is the principle: no value changes silently. Every reading has a status, and every correction leaves a trail.

## Four sources of false kilowatt-hours in a MES system

### 1. The CT ratio in the wrong place, or nowhere

A transformer-rated meter measures current through a current transformer, so its reading has to be multiplied by the ratio. A TESCO training deck for the Mississippi Electric Meter School (2018) gives plain examples. A dual-ratio transformer marked in the billing system as 400:5 instead of 800:5 produces a bill half the actual amount, and the reverse mistake doubles it. One of three transformers wired backwards cuts the bill to a third, and one broken wire to a single transformer leaves two-thirds (TESCO, 2018).

Plants add a third option. The ratio gets set in the meter, again in the gateway and once more in the software, so it is applied twice. Or it is set nowhere, because everyone assumed someone else had done it. The ratio needs exactly one home in the signal configuration, applied the same way on every screen and in every report.

### 2. A data gap comes back as a spike

An energy meter register only counts up. After a transmission gap, the first new reading contains everything consumed during the outage. If the system computes usage as the difference between consecutive readings and books it to the interval in which the new reading arrived, you get the compressor-room story: zero overnight and a phantom peak in the morning. The difference is real; how it was spread over time is unknown. The system can distribute it across the gap and flag it as an estimate, or leave it for a person to decide. What it must not do is pretend it was one hour's consumption.

### 3. A jump that is not consumption

A meter swap, a register reset, a rollover, test mode or a transmission error all produce increments that have nothing to do with the machine's work. In VEE, the spike check catches them. In a plant, a threshold derived from the meter's own history does the same job: an increment above it stays out of consumption and waits for review. Without that check, one bad reading can push a department's monthly usage up by an order of magnitude and spoil the energy baseline for a year.

### 4. The last value stretched forever

The Sparkplug B specification (Eclipse Foundation, version 3.0, 2022) describes what should happen when an edge node, such as a gateway collecting meter data, loses its connection. The node registers an NDEATH message with the MQTT broker as its Will Message, and the broker publishes it once it detects the broken connection. The receiving application must then mark every value from that node as STALE. The NDEATH timestamp is the time of receipt, because the broker may deliver it late. The specification also covers data sent later from the gateway's buffer: it carries the `is_historical` flag and should not be treated as a current value (Eclipse Sparkplug 3.0).

In practice, not every sender follows the specification. A bridge or a disconnected gateway can vanish without an NDEATH. If the system does not detect that on its own, the machine's last state and last power reading persist in reports indefinitely. Buffered data that arrives late must land at its original time, not at the moment it was received.

### Example: what one wrong CT ratio costs

A worked example, not data from a real plant. A compressor room actually uses 400 MWh a year. Its meter has an 800:5 transformer, but the software was configured with 400:5, so reports show 200 MWh. At EUR 0.2070 per kWh (Eurostat's Polish average for H1 2026), the missing 200 MWh is EUR 41,400 a year that never gets assigned to compressed air. The kWh per cubic metre looks twice as good as it is, and a heat recovery project for the compressors loses out to other investments because its savings potential appears to be half its real size.

## How a MES system should handle energy meter data

The VEE rules and the Sparkplug specification point to a handful of principles you can check in any system, including the one you run today:

1. **Signal meaning comes only from explicit configuration.** Whether a signal is a cumulative counter or instantaneous power, its unit and its transformer ratio are set by a person. The system never infers them from the signal name or the shape of the chart.
2. **A missing reading is missing data, not 0 kWh.** Zero means the machine drew no energy. Missing means we do not know. Reports must keep the two apart.
3. **A spike, or a pair of readings across a gap, gets a “for review” status.** It does not slip quietly into energy or production totals.
4. **Consumption across a gap is spread over the periods and flagged.** The total still adds up, and the reader knows which part is an estimate.
5. **Buffered data lands at its original time.** The system detects gaps itself, even without an NDEATH.
6. **A meter correction leaves a trail.** Saved reports and indicator snapshots affected by it can be recalculated, and those whose up-to-dateness is unknown are marked as such.

In OmniMES these principles shipped in released versions 5.5 and 5.6, described in the [changelog](/en/changelog). A counter jump above the threshold, a pair of readings after a gap and work after a long standstill are marked “for review”. The transformer ratio is taken from the signal on every screen, consumption across a gap between readings is split over the periods, and a missing reading is shown as no data. Samples delivered late from a gateway buffer land at their original time, and a data gap is recognised even when the sender disappeared without an NDEATH. In 5.6 the “Recalculate” button also appears next to the meter correction marker, and a snapshot saved without information about its calculation rules shows “Up-to-dateness unknown”.

## Who meters energy by department, and what they learned

Data problems do not start with software. Mannington Mills, a maker of resilient, laminate, hardwood and tile flooring, installed 40 Schneider Electric POWERLOGIC Series 2000 Circuit Monitors at its Salem, New Jersey site in 1995. The system was set up only for budget cost allocation and was owned by the accounting department. Nobody monitored the sub-meters or kept the software up to date, so the meters fell into disrepair. A review in 2008 found malfunctioning control devices on four of them. The plant brought in regular manual check readings, weekly server reports to catch defects, a preventive maintenance plan and a year of distributor support. The replacement Series 3000 meters were expected to cost about USD 1,000 each (U.S. DOE, Energy Matters, 2010).

Prakash Rao, Michael R. Muller and Garan Gunn put the broader point in a 2017 paper in the *CIRP Journal of Manufacturing Science and Technology*: with more and more submetering options, collecting data is not the challenge; collecting data that leads to actionable information is. They propose a metering assessment with temporary submeters before permanent ones are installed, so the plant avoids gathering data it does not need (Rao et al., 2017).

Utilities built VEE because billing depends on readings. A manufacturing plant has the same interest; it just bills internally, between departments, orders and savings projects.

## Barriers and limitations

- **An estimate is still an estimate.** Spreading consumption across a gap gives the right total, but the profile inside the gap is an approximation. Settlement with your energy supplier relies on the billing meter, not a sub-meter in the MES.
- **Thresholds raise false alarms.** A restart after a long stop or a new machine in the department looks like a spike. Someone has to review flagged readings, and maintenance teams rarely have time to spare.
- **CT documentation drifts from reality.** After switchgear upgrades, transformers sometimes get replaced without the configuration being updated. The TESCO deck recommends verifying the meter multiplier and serial number on site, among other items, because errors there affect measured values (TESCO, 2018). No software replaces that check.
- **Older meters have no timestamps.** When polled over Modbus, the gateway stamps the reading time. If its clock drifts, the whole profile shifts.
- **Recalculating history changes reports already sent.** The corrected March figure means a different number in the report management received in February. That has to be shown openly, not swapped in silently.

## Where to start

1. **Inventory your meters.** For each one: signal type (counter or power), unit, transformer ratio and where it is applied (meter, gateway or software).
2. **Run a sum check.** Compare the sum of sub-meters with the main meter over the same period. A large, steady difference often points to a ratio error, an unmetered load or a meter counted twice.
3. **Review last month's gaps and spikes.** How many gaps were there, how long, and how did the system book consumption after each one?
4. **Agree a correction rule.** Decide who approves a meter correction and where the change is recorded.
5. **Only then move to costs and EnPIs.** Energy per order and efficiency indicators make sense only on data that has passed these steps.

If you would like to see how OmniMES flags gaps, spikes and meter corrections on demo data, book a free presentation.

## Sources

- Eurostat, *Electricity price statistics* (data extracted October 2026, H1 2026) — https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Electricity_price_statistics
- Eurostat, data workbook for the article (table 1 and figure 6) — https://ec.europa.eu/eurostat/statistics-explained/images/e/ef/Statistic_Explained_figures_for_Elec_2026_S1_V_1.xlsx
- California Public Utilities Commission, *CA Interval VEE Rules* — https://files.cpuc.ca.gov/wkgrp/wk-group/dai/pswg3/intervalvee.doc
- California Public Utilities Commission, *Appendix C-VEE: Validation, Editing and Estimation (VEE) Technical Methods* — https://files.cpuc.ca.gov/wkgrp/wk-group/dai/pswg/APDXCVEE.DOC
- T. Lawton, TESCO – The Eastern Specialty Company, *Transformer Rated Metering*, Mississippi Electric Meter School, 10 October 2018 — https://www.slideshare.net/tescometering/transformer-rated-metering
- Eclipse Foundation, *Sparkplug 3.0.0 Specification* — https://sparkplug.eclipse.org/specification/version/3.0/documents/sparkplug-specification-3.0.0.pdf (source text: https://github.com/eclipse-sparkplug/sparkplug)
- U.S. Department of Energy, Industrial Technologies Program, *Mannington Mills tackles sub-metering system issues*, Energy Matters, Winter 2010 (reprinted by Reliable Plant) — https://reliableplant.com/Articles/Print/28146?id=28146
- P. Rao, M. R. Muller, G. Gunn, *Conducting a metering assessment to identify submetering needs at a manufacturing facility*, CIRP Journal of Manufacturing Science and Technology 18 (2017) — https://eta-publications.lbl.gov/publications/conducting-metering-assessment
- OmniMES, *Changelog* (versions 5.5 and 5.6) — https://www.omnimes.com/en/changelog
