# TubaTek Design System roadmap

This twelve-month plan assumes one founder working with AI. Review capacity monthly. Delay dependent milestones when P0 criteria remain unmet. Assess impact before deferring P1 work.

- Months 1–3 cover foundations and a Vue preview.
- Months 4–6 deliver forms, grids and the alpha shell.
- Months 7–9 cover ERP workflows, reporting and beta accessibility.
- Months 10–12 cover framework integration, RC trials and release approval.

Each sprint starts with scenarios, risks and examples. Week two covers APIs and Lab demos. Week three covers integration and testing. In week four, demonstrate the work, fix defects, record decisions and reprioritize. Define fixtures, acceptance criteria and reviewers before starting. Close work with test or review evidence, documentation and rollback guidance for application changes. The [backlog CSV](backlog.csv) lists minimum dependencies. Fixtures allow earlier experiments.

## DS-01

**Foundations** · Validate identity and tokens in the Lab.

| ID | Task | Priority | Dependency | Acceptance |
|---|---|---|---|---|
| DS-01A | Principles | P0 | - | Document information hierarchy with an invoice example |
| DS-01B | Identity | P0 | DS-01A | Founder approves the mark and primary color on both backgrounds |
| DS-01C | Tokens | P0 | DS-01A | 102 unique CSS names and 18 matching roles in both modes |
| DS-01D | Internal distribution | P0 | DS-01C | Clean CSS and JSON builds match the source |
| DS-01E | Lab | P0 | DS-01D | Find and copy variables by keyboard on three engines |
| DS-01F | Verification | P0 | DS-01E | Check contrast in both modes and prevent page overflow at 320px |

## DS-02

**Theme and layout** · Scope themes and layout to each workspace.

| ID | Task | Priority | Dependency | Acceptance |
|---|---|---|---|---|
| DS-02A | Theme API | P0 | DS-01 | Apply and reset nested scopes without affecting siblings |
| DS-02B | White labeling | P0 | DS-01 | Accept only valid colors for approved roles |
| DS-02C | Tenant switching | P0 | DS-01 | Clear old overrides even if tenant A loads after B |
| DS-02D | Icons | P1 | DS-01 | Label or hide all 20 icons from screen readers |
| DS-02E | Grid | P0 | DS-01 | Fit 4/8/12 columns at 360/768/1440px without overflow |
| DS-02F | Density | P0 | DS-01 | Preserve focus across compact and comfortable modes |

## DS-03

**Core UI** · Ship shared controls and feedback.

| ID | Task | Priority | Dependency | Acceptance |
|---|---|---|---|---|
| DS-03A | Button | P0 | DS-02 | Enter and Space activate once and loading blocks repeats |
| DS-03B | Link | P0 | DS-02 | Support keyboard navigation and identify external links |
| DS-03C | Badge | P0 | DS-02 | Provide text labels for four color states |
| DS-03D | Dialog | P0 | DS-02 | Contain focus and restore it on close |
| DS-03E | Toast | P0 | DS-02 | Announce once and provide a close button |
| DS-03F | Packaging | P0 | DS-02 | Import individual controls in a clean Vue app without the Lab |

## DS-04

**Forms** · Build accessible data entry and validation.

| ID | Task | Priority | Dependency | Acceptance |
|---|---|---|---|---|
| DS-04A | Field | P0 | DS-03 | Associate labels and errors with unique IDs in repeated fields |
| DS-04B | Select | P0 | DS-03 | Search Vietnamese text and select by keyboard then press Escape |
| DS-04C | Currency | P0 | DS-03 | Preserve valid fractional digits for VND and USD |
| DS-04D | Date | P0 | DS-03 | Keep the business date unchanged in UTC and UTC+7 |
| DS-04E | Validation | P0 | DS-03 | Use only the latest asynchronous result |
| DS-04F | Customer form | P0 | DS-03 | Focus the first invalid field and retain other values |

## DS-05

**Data grid** · Navigate large business datasets.

| ID | Task | Priority | Dependency | Acceptance |
|---|---|---|---|---|
| DS-05A | Columns | P0 | DS-04 | Right-align numbers and name headers accessibly |
| DS-05B | Sorting | P0 | DS-04 | Sort consistently including empty values |
| DS-05C | Filtering | P0 | DS-04 | Reset the original dataset and discard stale responses |
| DS-05D | Pagination | P0 | DS-04 | Preserve keyed selections across pages |
| DS-05E | Virtualization | P1 | DS-04 | Render fewer than 150 DOM rows for 10000 fixtures |
| DS-05F | Keyboard | P0 | DS-04 | Navigate from first to last cell and restore focus after editing |

## DS-06

**App shell** · Unify navigation across apps.

| ID | Task | Priority | Dependency | Acceptance |
|---|---|---|---|---|
| DS-06A | Shell | P0 | DS-05 | Skip to the single main landmark |
| DS-06B | Menu | P0 | DS-05 | Close the drawer with Escape and restore focus |
| DS-06C | Breadcrumb | P0 | DS-05 | Preserve the active level on deep links and Back |
| DS-06D | Workspace | P0 | DS-05 | Clear selections and notifications on organization changes |
| DS-06E | Permissions | P0 | DS-05 | Hide restricted items and simulate a safe 403 response |
| DS-06F | App errors | P0 | DS-05 | Support retry while navigation remains available |

## DS-07

**Business patterns** · Compose realistic ERP workflows.

| ID | Task | Priority | Dependency | Acceptance |
|---|---|---|---|---|
| DS-07A | List | P0 | DS-06 | Show loading and empty states plus errors and populated results |
| DS-07B | Details | P0 | DS-06 | Keep filters when returning to the list |
| DS-07C | Document | P0 | DS-06 | Match line totals to invoice totals across three fixtures |
| DS-07D | Approval | P0 | DS-06 | Leave state unchanged after cancellation |
| DS-07E | Wizard | P0 | DS-06 | Preserve the session draft when stepping back |
| DS-07F | Sample app | P0 | DS-06 | Run the customer-to-invoice demo offline after loading |

## DS-08

**Analytics** · Explain metrics and drill into reports.

| ID | Task | Priority | Dependency | Acceptance |
|---|---|---|---|---|
| DS-08A | KPI | P0 | DS-07 | Distinguish zero from missing values and identify comparison periods |
| DS-08B | Charts | P0 | DS-07 | Provide equivalent tables for bar and line charts |
| DS-08C | Period filter | P0 | DS-07 | Update cards and tables together |
| DS-08D | Drill-down | P0 | DS-07 | Match detail totals to the selected KPI |
| DS-08E | Export | P0 | DS-07 | Neutralize formulas in CSV input |
| DS-08F | Print | P1 | DS-07 | Retain headings and units in browser-generated A4 PDFs |

## DS-09

**Inclusive UX** · Audit accessibility and localization.

| ID | Task | Priority | Dependency | Acceptance |
|---|---|---|---|---|
| DS-09A | AA matrix | P0 | DS-08 | Record evidence or defects for each applicable criterion |
| DS-09B | Screen readers | P0 | DS-08 | Founder accepted NVDA and WebKit for v1.0.0. VoiceOver on a physical Mac remains untested |
| DS-09C | Reflow | P0 | DS-08 | Allow only internal table scrolling at 320px and 400% zoom |
| DS-09D | Languages | P0 | DS-08 | Cover all VI and EN keys and keep buttons visible with long text |
| DS-09E | RTL | P0 | DS-08 | Check tab order and directional icons in the RTL sample |
| DS-09F | Motion | P0 | DS-08 | Keep focus visible with reduced motion and forced colors |

## DS-10

**MFE adapters** · Share tokens across framework boundaries.

| ID | Task | Priority | Dependency | Acceptance |
|---|---|---|---|---|
| DS-10A | Host contract | P0 | DS-09 | Declare the theme version and reject unknown majors |
| DS-10B | Vue | P0 | DS-09 | Avoid listener accumulation over 100 mount cycles |
| DS-10C | Web Components | P0 | DS-09 | Apply and reset semantic roles inside a shadow root |
| DS-10D | React | P0 | DS-09 | Prevent duplicate registrations in Strict Mode |
| DS-10E | Concurrent apps | P0 | DS-09 | Change themes independently in two apps |
| DS-10F | Rollback | P0 | DS-09 | Restore the previous adapter while retaining shell navigation |

## DS-11

**Developer tools** · Make adoption and API lookup repeatable.

| ID | Task | Priority | Dependency | Acceptance |
|---|---|---|---|---|
| DS-11A | Portal | P0 | DS-10 | Document APIs and examples plus errors and keyboard use for every component |
| DS-11B | CLI | P0 | DS-10 | Build a sample app from an empty directory |
| DS-11C | Drift detection | P0 | DS-10 | Exit with a nonzero code for invalid variables |
| DS-11D | MCP | P0 | DS-10 | Read only approved catalog versions and reject external paths |
| DS-11E | AI | P1 | DS-10 | Use only selected catalog tokens across 20 sample requests |
| DS-11F | Quickstart | P0 | DS-10 | Two independent Codex AI sessions completed the example within 15 minutes each under v1.0.0 approval |

## DS-12

**Stable release** · Review v1.0 and open source readiness.

| ID | Task | Priority | Dependency | Acceptance |
|---|---|---|---|---|
| DS-12A | API freeze | P0 | DS-11 | No unapproved breaking changes relative to the RC |
| DS-12B | Supply chain | P0 | DS-11 | Map the SBOM to package versions and checksums |
| DS-12C | Rights | P0 | DS-11 | Inventory distribution rights for code and fonts plus icons and logos |
| DS-12D | Rehearsal | P0 | DS-11 | Clean-install the RC and restore the previous archived artifact |
| DS-12E | Acceptance | P0 | DS-11 | Close all P0 items and obtain founder acceptance for v1.0.0 |
| DS-12F | Release | P0 | DS-12E | Publish only approved packages and smoke-test a clean install |
