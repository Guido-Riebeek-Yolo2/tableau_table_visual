# Load on open

The grid starts with one row per closed group. Clicking **+** loads that group's rows. It switches on by itself when the sheet's workbook has a parameter named `<prefix> Open Groups (P)` next to fields named `<prefix> Grid Level 1`, `2`, and so on. Without the parameter the grid works as before.

## Set up a sheet (example: Kp.04)

1. Create a parameter **`Kp.04 Open Groups (P)`**: type String, allowable values All, current value empty. Don't show it on the dashboard.
2. Duplicate `Kp.04 Grid Level 2` to `5` and name the copies **`Kp.04 Grid Level 2 (Full)`** to **`5 (Full)`**. Leave Grid Level 1 alone.
3. Replace the formulas of the original `Kp.04 Grid Level 2` to `5` with the ones below. They stay on the Rows tile.

Level 2:

```
IF CONTAINS([Kp.04 Open Groups (P)], "¦*2¦")
OR CONTAINS([Kp.04 Open Groups (P)], "¦" + IFNULL([Kp.04 Grid Level 1], "Null") + "¦")
THEN [Kp.04 Grid Level 2 (Full)]
ELSE "(not loaded)" END
```

Level 3:

```
IF CONTAINS([Kp.04 Open Groups (P)], "¦*3¦")
OR CONTAINS([Kp.04 Open Groups (P)], "¦" + IFNULL([Kp.04 Grid Level 1], "Null") + "»" + IFNULL([Kp.04 Grid Level 2 (Full)], "Null") + "¦")
THEN [Kp.04 Grid Level 3 (Full)]
ELSE "(not loaded)" END
```

Levels 4 and 5: the same pattern. Change the number in `"¦*3¦"`, and add `+ "»" + IFNULL([Kp.04 Grid Level 3 (Full)], "Null")`, then the same for level 4, before the closing `+ "¦"`.

Copy `¦`, `»` and `(not loaded)` exactly. A level set to None must return empty text (`''`), as the current calcs do.

## What changes on such a sheet

- **Expand rows** is always on.
- **Export all rows** is off. Open the groups you need and export as shown.
- Anything that loads level 3 or deeper for every group at once (Expand all, Group rows off, a level moved to Columns) asks for a second click.
- Differences between periods, and distinct counts across closed groups, stay blank until the groups are open.

## Test locally

Run this in the repo folder, then open the test workbook in Tableau Desktop:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

The sheet's extension must point to `http://localhost:8765/index.html`.
