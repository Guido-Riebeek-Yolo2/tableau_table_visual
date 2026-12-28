# Load on open

The grid starts with one row per closed group, and Tableau only sends the rows of groups that are opened. It switches on by itself when the workbook has a text parameter `<prefix> Open Groups (P)` next to fields `<prefix> Grid Level 1`, `2`, and so on. Without it the grid works as before.

## Convert a sheet (example: Kp.04)

The dashboard and its dropdowns stay as they are.

**Before you start:** the Grid Level parameters and calculations must use text values (`'Operator'`), and None must return empty text (`''`).

1. Create a parameter **`Kp.04 Open Groups (P)`**: type String, all values allowed, current value empty. Don't show it on the dashboard.
2. Wrap the calculations `Kp.04 Grid Level 2` to `5` as below. Leave Grid Level 1 alone.
3. Create the calculation **`Kp.04 Row Count`** and put it on the **Fields** tile. The grid uses it but never shows it.

### Step 2: wrap a level

Grid Level 3 as the example. The existing `CASE … END` goes in unchanged:

```
IF CONTAINS([Kp.04 Open Groups (P)], "¦*3=" + [Kp.04 Grid Level 3 (P)] + "¦")
OR CONTAINS([Kp.04 Open Groups (P)], "¦" + IFNULL([Kp.04 Grid Level 1], "Null") + "»" + IFNULL([Kp.04 Grid Level 2], "Null") + "¦")
THEN
CASE [Kp.04 Grid Level 3 (P)] … END
ELSE "(not loaded)" END
```

For another level, change the `3` in both places on the first line and list all levels above it on the second line, joined by `+ "»" +`. Level 2 only lists Grid Level 1.

### Step 3: the row count

Repeat the **unwrapped** `CASE … END` of levels 2 to 5:

```
COUNTD(IF CONTAINS([Kp.04 Open Groups (P)], "¦#") THEN
IFNULL([Kp.04 Grid Level 1], "Null")
+ (IF CONTAINS([Kp.04 Open Groups (P)], "¦#2¦") THEN "»" + IFNULL(CASE [Kp.04 Grid Level 2 (P)] … END, "Null") ELSE "" END)
+ (IF CONTAINS([Kp.04 Open Groups (P)], "¦#3¦") THEN "»" + IFNULL(CASE [Kp.04 Grid Level 3 (P)] … END, "Null") ELSE "" END)
+ (the same for "¦#4¦" and "¦#5¦")
END)
```

Copy `¦`, `»`, `#` and `(not loaded)` exactly.

> A new option in a Grid Level dropdown must be added in two places: the Grid Level calculation and Row Count.

## What changes for viewers

- **Expand rows** is always on.
- **Export to Excel** (all rows) and **Expand all** count the rows first. Up to 100,000 they go on, up to 500,000 the grid asks, above that it says to filter first.
- Differences between periods, and distinct counts that need rows of a closed group, stay blank until the group is open.

Without Row Count, the export only contains what is on screen, and loading level 3 or deeper for every group asks for a second click.

## Test locally

Run this in the repo folder, then open a test copy of the workbook in Tableau Desktop:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

The sheet's extension must point to `http://localhost:8765/index.html`. Don't publish that copy.
