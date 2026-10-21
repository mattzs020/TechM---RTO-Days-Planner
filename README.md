# TechM RTO & WFH Monthly Attendance Tracker + Planner

A responsive, **100% local and offline** Return-to-Office (RTO) monthly tracker and planner. Designed to mirror your actual timesheet audit logic, support first-month new-hire exceptions, track the 5-hour daily office threshold, and provide an interactive **"Plan My Remaining Days"** planner.

---

## 🌟 Key Requirements Implemented

### 1. Company Policy & Top Settings (User-Editable)
- **Monthly Office Requirement**: Default `12` days (editable with `+` / `−` steppers).
- **New Hire Exception**: Default `5` exception days for first month (editable, e.g. `5` in September 2026, `0` in October 2026).
- **Effective First-Month Requirement**:
  $$\text{Effective Target} = 12 - 5 = 7 \text{ office days}$$
- **Minimum Office Time per Day**: Default `5.0` hours (editable threshold).
- **Weekends**: Saturdays & Sundays do not count.
- **Company Public Holidays**: Gazetted holidays (e.g. Sep 14 Ganesh Chaturthi) do not count as required office days.

### 2. Office Attendance Tracking vs Timesheet Hours
- **Office $\ge$ 5.0 hrs**: ✅ Credited as an **Office Day**.
- **Office < 5.0 hrs (Partial WFH)**: Flagged as `⚠️ Partial (< 5 hrs - Not Credited)`. Does not count towards the 12-day (or 7-day) quota unless office hours reach 5.0h.
- **Full WFH**: 0 office hours $\to$ `🏠 WFH`.
- **New Hire Exception**: Satisfies the 5-day joining exception quota.
- **Holiday**: `🎉 Company Holiday`.
- **Weekend**: `💤 Weekend`.
- **Leave / PTO**: `🏖️ Personal Leave`.

### 3. Pre-loaded with Your Actual September 2026 Case
When opened, the tracker automatically seeds your exact records:
| Date | Status | Hours | New Hire Exception | Timesheet Audit Result | Notes |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Sep 11 (Fri)** | New Hire Exception | 0.0 | ☑️ Yes | `🆕 New Hire Exception` | New hire exception |
| **Sep 14 (Mon)** | Company Holiday | 0.0 | ☐ | `🎉 Ganesh Chaturthi / Samvatsari` | Company Holiday |
| **Sep 15 (Tue)** | New Hire Exception | 0.0 | ☑️ Yes | `🆕 New Hire Exception` | New hire exception |
| **Sep 16 (Wed)** | New Hire Exception | 0.0 | ☑️ Yes | `🆕 New Hire Exception` | New hire exception |
| **Sep 17 (Thu)** | New Hire Exception | 0.0 | ☑️ Yes | `🆕 New Hire Exception` | New hire exception |
| **Sep 18 (Fri)** | Office / Partial WFH | **5.08** | ☐ | `✅ Office Day (5.08h ≥ 5h)` | Office / Partial WFH — 5.08 hrs |
| **Sep 21 (Mon)** | WFH | 0.0 | ☐ | `🏠 WFH` | Full WFH |
| **Sep 22 (Tue)** | Office / Partial WFH | **5.00** | ☐ | `✅ Office Day (5.00h ≥ 5h)` | Office / Partial WFH |
| **Sep 23 (Wed)** | Office / Partial WFH | **5.00** | ☐ | `✅ Office Day (5.00h ≥ 5h)` | Office / Partial WFH |
| **Sep 24 (Thu)** | Office / Partial WFH | **5.00** | ☐ | `✅ Office Day (5.00h ≥ 5h)` | Office / Partial WFH (Today) |

**September 2026 Summary Scorecard:**
- **Required Office Days**: **7** ($12 - 5$)
- **Office Days Completed**: **4** (Sep 18, Sep 22, Sep 23, Sep 24)
- **Office Days Remaining**: **3** ($7 - 4 = 3$)
- **New Hire Exceptions Used**: **4 / 5** (1 remaining)
- **Eligible Working Days Remaining in Month**: **4** (Sep 25, Sep 28, Sep 29, Sep 30)
- **Status Banner**: `🟡 Still Need 3 Office Days (57% Achieved)`
- **Guidance**: *"You need to attend office on any 3 of the remaining 4 eligible working days."*

### 4. Interactive "Plan My Remaining Days" Section
- Displays checkboxes for all upcoming eligible working days:
  - `☐ 25 Sep (Fri)`
  - `☐ 28 Sep (Mon)`
  - `☐ 29 Sep (Tue)`
  - `☐ 30 Sep (Wed) [Optional]`
- **Live Projection**:
  - Clicking `✨ Quick-Pick Suggested Days` or checking 3 dates automatically updates the status:
    $$4 \text{ Done} + 3 \text{ Planned} = 7 / 7 \to \text{🟢 Projected Target Met! (100% Compliant)}$$
  - Checking `30 Sep` adds surplus/optional attendance.

### 5. Transitioning to Future Months (e.g. October 2026)
- In October 2026, simply change the month dropdown to **October**:
  - New Hire Exception automatically defaults to `0` (or whatever you set).
  - Target becomes `12` office days.
  - All days start fresh as `🏠 WFH` default, with Gandhi Jayanti (Oct 2) and Dussehra (Oct 20) pre-flagged as holidays.
  - You can immediately start logging your October attendance!

### 6. Dual Interactive Views
- **`📋 Daily Attendance Table (Timesheet Log)`**: Full editable table with inline dropdowns, hours inputs, exception checkboxes, and live audit badges.
- **`📅 Visual Calendar Grid`**: 7-day monthly calendar showing color-coded chips, hours, and status. Clicking any calendar day jumps to and focuses the table row!

### 7. 100% Local, Offline & Zero Server Required
- Runs completely in browser via `file:///.../index.html`.
- All monthly entries are auto-saved in `localStorage` keyed by month/year.
- **Export to Outlook / Google Calendar (`.ics`)**: Generates an `.ics` calendar file with all verified and planned office days.
- **Copy Summary for Teams / Email**: Formats a schedule and timesheet breakdown to paste into Teams or email your manager.
- **Save / Load Local Backup (JSON)**: Save your data to a `.json` backup file or restore it anytime.

---

## 🚀 How to Run

Double-click [`index.html`](file:///c:/Users/matha/Antigravity/TechM%20-%20WFO/index.html) in Windows File Explorer or open it in Google Chrome, Microsoft Edge, or Mozilla Firefox.
