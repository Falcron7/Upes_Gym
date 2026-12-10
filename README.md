<p align="center">
  <img src="www/logo.png" width="110" alt="UPES Gym logo">
</p>

<h1 align="center">UPES Gym</h1>
<p align="center"><b>Stronger every day.</b><br>The offline attendance app for the UPES gymnasium, Bidholi Campus.</p>

---

## The problem

The gym marked attendance by hand. Staff could not quickly tell who had actually come, whether a pass holder was attending, or how often anyone turned up. Paper registers get lost, and nobody can total them at month end.

## The solution

UPES Gym replaces the paper register with an Android app that works with **no internet**. Staff register each pass holder once, then mark attendance with one tap or by typing a SAP ID. The app records every absence itself and turns the whole record into an Excel sheet in one tap.

## How it looks

<table>
  <tr>
    <td align="center"><img src="docs/home.png" width="210"><br><b>Home</b><br>Live check-in count and one-tap marking</td>
    <td align="center"><img src="docs/students.png" width="210"><br><b>Students</b><br>Everyone with a pass, searchable</td>
    <td align="center"><img src="docs/student-detail.png" width="210"><br><b>Student detail</b><br>Present, absent and last 14 days</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/records.png" width="210"><br><b>Records</b><br>Any date, plus Excel export</td>
    <td align="center"><img src="docs/add-student.png" width="210"><br><b>Add student</b><br>Photo, SAP ID, course, year, timing</td>
    <td></td>
  </tr>
</table>

The screenshots use demo students, not real records.

## What it does

| Feature | What staff get |
|---|---|
| **Works offline** | No internet, no server, no login. Everything is stored on the phone. |
| **One-tap attendance** | Tap Mark next to a student, or type the SAP ID at the desk and press Enter. |
| **Slot filter** | See only the students due in 6-7 PM, 7-8 PM and so on. |
| **Student register** | Add, edit and remove students with photo, name, SAP ID, course, year and timing, the same fields as the printed pass. |
| **Automatic absences** | Any day with attendance counts as a gym day. Whoever was not marked that day is logged as absent, with no extra work. |
| **Student history** | Tap a student to see days present, days absent, attendance percentage and recent days. |
| **Excel export** | One tap makes a workbook with four sheets: Summary, Register, Absent log and Students. Export a month or all time. |
| **Backup and restore** | Save a backup file and restore it on any phone. |

## Why it matters

- **Accountability.** Staff can see who really comes, not just who holds a pass.
- **Time saved.** Check-in takes seconds, and month-end reports take one tap.
- **Fair decisions.** Attendance percentages show who uses their pass, which helps with renewals and slot planning.
- **No setup cost.** No server, no subscription and no internet bill.

## Install on Android

1. Open the **Actions** tab of this repository and open the latest successful **Build Android APK** run.
2. Download **UPES-Gym-APK** from the Artifacts section and unzip it.
3. Send `app-debug.apk` to the gym phone and tap it. Allow **Install unknown apps** when asked.
4. Open **UPES Gym** and add your first student.

To try it on a computer, open `www/index.html` in Chrome.

## Daily use

1. Open the app. The Home tab shows today's check-in.
2. When a student arrives, tap **Mark** next to their name, or type their SAP ID and press **Mark**.
3. At the end of the month, open **Records**, choose the month and tap **Export month**. Save the sheet to Drive or send it on WhatsApp.
4. Once a week, tap **Save backup** on the Records tab.

## Important notes

- Data lives on one phone. Use a single phone at the desk.
- Uninstalling the app or clearing its data deletes the records. Keep your weekly backup.
- A student's absences count from the day they were added.

## Built with

HTML, CSS and JavaScript, wrapped as an Android app with [Capacitor](https://capacitorjs.com). Excel files are made with SheetJS. The font is Outfit. Everything is bundled, so the app never needs the internet.

## Project layout

```
www/                  the app (index.html, app.js, style.css, fonts, logo)
scripts/icons.py      builds the Android launcher icons from the logo
.github/workflows/    builds the APK automatically on GitHub
docs/                 screenshots used in this README
```

---

<p align="center">Made for the UPES gymnasium, Bidholi Campus.</p>
