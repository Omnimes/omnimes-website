---
title: 'MTBF and MTTR in your MES system: where failure and repair times should come from, so maintenance plans on facts'
status: 'published'
author:
  name: 'Martin Szerment'
  picture: '/images/1645307189660-I1OD.jpg'
slug: 'mtbf-and-mttr-in-a-mes-system-where-failure-and-repair-times-should-come-from'
description: 'A large plant loses 27 hours a month to unplanned downtime on average, and each stop now takes longer to fix than in 2019 (Siemens, 2024). How a MES system calculates MTBF and MTTR from the machine state signal and maintenance requests, where the two metrics go wrong, and where to start cleaning up the data.'
coverImage: '/images/post-mtbf-mttr/cover-mtbf-mttr-en.png'
lang: 'en'
tags: [{"value":"maintenance","label":"Maintenance"},{"value":"productionEfficiency","label":"Production efficiency"},{"value":"mesSystem","label":"MES System"},{"value":"omniMES","label":"OmniMES"}]
publishedAt: '2026-12-14T08:00:00.000Z'
---

An injection moulding machine fails at 22:10. The technician has it running again before midnight, but closes the work order the next morning after the shift briefing. If the software takes the closing time as the end of the failure, the report shows a nine-hour repair instead of one under two hours. At month end the maintenance manager sees MTTR climbing and asks for another technician, while the team is actually faster than six months ago.

MTBF and MTTR are the two simplest reliability metrics. That is exactly why they are so easy to get wrong. This article covers where a [MES system](/en/mes-system) should take failure and repair times from, where the numbers drift, and how to clean up the data before it drives inspection plans and budgets.

## What MTBF and MTTR measure in a MES

**MTBF** (mean time between failures) tells you how long a machine runs before it fails again. IBM gives the formula as total operating time divided by the number of failures in that time. In IBM's own example, a machine runs 8 hours a day, 5 days a week, which is 2,080 hours a year; with 4 failures, MTBF is 520 hours (IBM, MTBF). The metric applies to repairable equipment. For parts that are replaced after failure, the measure is MTTF, mean time to failure.

**MTTR** (mean time to repair) is total repair time divided by the number of repairs. IBM says it covers the period from the moment of failure until the equipment is fully functional again, including detection and diagnosis (IBM, MTTR). The same page asks a question every plant runs into: does the clock start when the technician begins work, or when they know the cause? IBM notes that the choice of start and end points affects the accuracy of the metric.

Two practical consequences:

- MTBF depends on machine operating time, not calendar time. A machine that stood idle for two weeks without orders did not "earn" failure-free hours in that period.
- MTTR depends on who records the start and end of a failure, and when. If a person types it in after the fact, the metric measures recording discipline, not repair speed.

A manufacturing execution system (MES) has an edge here over a stand-alone maintenance management system (CMMS). It sees the machine state signal, so it knows when the machine stopped and when it started again. The point is to combine what the technician records with what the machine reports.

## Fewer stops, but each one lasts longer

Siemens has been asking large industrial companies about the cost of unplanned downtime since 2019. Its 2024 report draws on 181 interviews with maintenance, engineering and IT staff, conducted between April 2019 and March 2023 (Siemens, 2024). The key figures:

- the world's 500 largest companies lose around $1.4 trillion a year to unplanned downtime, or 11% of revenue;
- an average large plant has 25 unplanned downtime incidents a month, down from 42 in 2019;
- it loses 27 hours a month to them, down from 39 in 2019;
- in automotive, an hour of downtime costs $2.3 million;
- almost half of the companies surveyed have a predictive maintenance team, twice as many as in 2019, and nine in ten collect some machine health data.

![Unplanned downtime in a large plant according to Siemens: 42 stops a month in 2019 and 25 in 2023, 39 and 27 downtime hours a month, 0.93 and 1.08 hours per stop on average (OmniMES calculation)](/images/post-mtbf-mttr/downtime-2019-2023-en.png)

The same report contains a sentence that is easy to miss: the average plant is taking longer to get running again. The report's own data shows it. In 2019 there were 0.93 hours per stop on average (39 ÷ 42); in the latest survey, 1.08 hours (27 ÷ 25). That is our calculation, not a figure Siemens publishes, but the direction is clear: failures are less frequent, repairs take longer. A plant that only tracks total downtime hours will not see this. It shows up only when MTBF and MTTR are tracked separately.

## How much maintenance work reaches the system at all

A metric is only as good as the records behind it. Surveys by Limble, a CMMS vendor, show what that looks like in practice:

- in an October 2026 survey of 686 US maintenance and operations professionals, 82% said their organisation has a CMMS, but only 39% said the whole team uses it regularly, and 71% had asked a colleague for information the system already held (Manufacturing Dive, 2026);
- leaders estimated their teams complete just 54% of scheduled preventive maintenance, and 47% reported more than 10 hours of unplanned downtime in a typical month (ibid.);
- in an earlier survey of more than 200 organisations, only 12% consistently logged 90% or more of their work. Teams with strong data discipline had 36% unplanned maintenance, against 56% for teams with weak discipline (Facilities Dive, 2026).

ABB researchers, drawing on six case studies inside their own company, state plainly that CMMS data typically suffers from data quality problems that distort reliability calculations if not addressed (Gitzel et al., 2018). They single out failures recorded against a functional location rather than the specific asset, which may have been replaced or moved in the meantime. Records like these, together with work nobody logged, end up in MTBF and MTTR.

## Five places where MTBF and MTTR go wrong

We found the errors below while reviewing the calculations in our own system. The fixes shipped in OmniMES 5.4 and 5.5 and are listed in the [changelog](/en/changelog). The same traps are worth checking in any tool that produces these metrics.

### 1. Failure end recorded as "now"

The close-order form suggests the current time. The technician closes the order in the morning and MTTR grows by a whole night. It works better when the system suggests the moment the machine started running again according to its state signal, and a person confirms it.

### 2. Request still open while the machine is already running

Requests often stay open until parts and notes are filled in. If the state signal shows production during that time, it is not failure time. Counted in, it inflates MTTR and deflates availability.

### 3. Repair time silently capped

Software that trims long stops to a fixed value for safety, say 12 hours, hides the most expensive failures. MTTR looks better and the biggest problems vanish from the report.

### 4. Plant MTBF calculated only from machines that failed

When total operating time includes only machines that had failures, department MTBF comes out too low. Machines that ran without faults contribute operating hours too. Leaving them out penalises the plant for having reliable equipment.

### 5. Operating hours without a state signal

An inspection "every 500 operating hours" needs an hour meter. If a machine has no state signal assigned and the system counts 0 hours for it, or uses calendar time, the inspection will fire late or early. The gap should show as missing data, not as zero.

One more trap, covered in more detail in our [OEE article](/en/blog/oee-you-can-make-decisions-on-where-inflated-figures-come-from-and-how-to-fix-them): the system must not guess which state is a failure from the colour or name of a status. The state category (running, failure, planned stop) comes from a field a person sets in the configuration.

### Example: how much one record moves MTTR

This is a worked example, not data from a real plant. A machine has three failures in a month. According to the state signal, the repairs took 1.5 hours, 2 hours and 0.5 hours, so MTTR is 4 ÷ 3, about 1.3 hours. One order closed in the morning with the end set to "now" turns 1.5 hours into 9 hours. MTTR rises to 11.5 ÷ 3, about 3.8 hours, almost three times higher. A single record decides the result for the whole month.

## Two data sources: the request and the machine signal

The state signal and the technician's request do not compete. Each answers a different question:

| Question | Better source |
|---|---|
| When did the machine stop and when did it restart? | machine state signal |
| Was it a failure or a planned stop? | state category from configuration, confirmed in the request |
| What broke and why? | request and work order |
| Which parts were used and how long did the technician work? | work order |

In OmniMES, the Maintenance module (since version 5.0) combines both. The operator reports a failure from the operator panel, with a photo and a link to the downtime. The technician runs the work order: status, assignment, work time, parts from the catalogue with stock issue, cause and actions taken. MTBF and MTTR can be calculated from requests or from telemetry, with a source switch in Analysis. Since version 5.4 the request close dialog suggests a "Machine running since" time based on the state signal, and time when the signal shows running is not counted as failure. Since version 5.5 operating hours, MTBF and MTTR are calculated from the state signal and requests of all machines, and the failure end is no longer filled in as "now" by default.

Failure data does not stay in maintenance. Downtime feeds OEE and the schedule; parts and technician hours feed costs in the ERP. The MES is one layer of a wider [production management system](/en/mes-system#production-management-system), alongside ERP and planning (APS). If failure times in the MES are guesses, the error travels on into the plan and the budget.

## Inspections by operating hours instead of the calendar

The O&M best practices guide prepared for the US Department of Energy's Federal Energy Management Program (FEMP) distinguishes three approaches. Reactive maintenance fixes things after they break. Preventive maintenance performs tasks on a schedule. Predictive maintenance bases the decision on the actual condition of the machine rather than a preset schedule (PNNL, FEMP).

According to the guide, a proper preventive programme saves 12–18% on average compared with purely reactive maintenance. A predictive programme can save a further 8–12% over preventive maintenance alone. The benchmark table in the same source puts reactive work at 40–60% in a typical facility and under 10% in the best ones (PNNL, FEMP).

Between calendar-based and predictive maintenance there is an intermediate step available to any plant with a state signal: inspections by operating hours. A machine that ran one shift this month does not need servicing as often as one that ran three. There is one condition: the hour meter must come from the signal, not from the calendar.

## Barriers and limitations

- **Not every machine has a state signal.** Older equipment needs retrofitting. Sometimes an analogue threshold, such as motor current, is enough, but someone has to choose it and check it on the shop floor.
- **The signal tells you when, not why.** A machine will not report the cause, the parts used or the work done. Without technicians' records, MTBF and MTTR cannot point to what to improve.
- **Few failures give an unstable average.** IBM points out that with very frequent preventive maintenance there may be too few failures to calculate MTBF reliably. For a machine with two failures a year, the event history matters more than the average.
- **Condition monitoring sensors cost money.** The ABB researchers note that accuracy and reliability requirements for condition monitoring often drive sensor costs up, which is why analysing failure records still makes sense (Gitzel et al., 2018).
- **Treat savings figures with care.** Siemens estimates that predictive maintenance cuts maintenance costs by 40%, but bases this on deployments of its own Senseye software. The Limble surveys come from a CMMS vendor, and the samples are mainly US companies and large plants.
- **An honest MTTR may look worse at first.** Once long failures that used to be capped enter the statistics, the average goes up. Warn management before the change, not after.

## Where to start

1. **Compare your last ten work orders with the state signal.** Check how far the failure end in the order is from the moment the machine restarted. That shows the size of the problem in a day.
2. **Agree on what counts as a failure.** Write down which state categories are failures and which are planned stops, and set them in the configuration of every signal.
3. **Check that every machine has a state signal.** Mark machines without one as "no data" instead of counting zero operating hours.
4. **Calculate department MTBF from all machines.** Including those with no failures in the period.
5. **Move inspections of machines with variable load to operating hours.** Start with a few machines that run one shift some weeks and three in others.
6. **Report MTBF and MTTR separately.** Total downtime hours hide what the Siemens report shows: there can be fewer failures while each one takes longer.

The Maintenance module is described in the [OmniMES documentation](https://docs.omnimes.com). If you want to see requests and the state signal on one screen, start with a free presentation.

## Sources

- Siemens, *The True Cost of Downtime 2024* — https://assets.new.siemens.com/siemens/assets/api/uuid:1b43afb5-2d07-47f7-9eb7-893fe7d0bc59/TCOD-2024_original.pdf
- IBM, *What is mean time between failure (MTBF)?* — https://www.ibm.com/think/topics/mtbf
- IBM, *What is mean time to repair (MTTR)?* — https://www.ibm.com/think/topics/mttr
- PNNL for the U.S. Department of Energy FEMP, *O&M Best Practices: Maintenance Approaches* — https://www.pnnl.gov/projects/om-best-practices/maintenance-approaches
- Manufacturing Dive, *Teams often miss preventive maintenance, raising costs and risks: Limble*, 8 October 2026 — https://www.manufacturingdive.com/news/maintenance-teams-downtime-AI-limble/832416
- Facilities Dive, *Maintenance performance requires discipline in data management: Limble*, 26 February 2026 — https://www.facilitiesdive.com/news/maintenance-performance-requires-discipline-in-data-management-limble/813229/
- Gitzel R., Subbiah S., Ganz C., *A Data Quality Dashboard for CMMS Data*, ICORES 2018, pp. 170–177, DOI 10.5220/0006552501700177 — https://www.scitepress.org/papers/2018/65525/65525.pdf
- OmniMES, *Changelog* (versions 5.0, 5.4 and 5.5) — https://www.omnimes.com/en/changelog
