# Pivot Grid: team guide

Pivot Grid is a Tableau viz extension that replaces the native text table. Authors build it like a normal sheet. Viewers can rearrange, sort, total, copy and export it like an Excel pivot table.

> [!NOTE]
> **Click a question to open it.** *Use the grid* is for everyone. The other how-to sections are for authors: you need edit access to the sheet.

## Build a grid

<details>
<summary>How do I make a visual with the extension?</summary>

You need Tableau 2024.2 or later and the file [pivot-grid.trex](pivot-grid.trex).

1. Create a new worksheet.
2. On the Marks card, open the mark type dropdown and choose **Add Extension**.
3. Choose **Access Local Viz Extensions** and select `pivot-grid.trex`.
4. Allow full data access when Tableau asks.
5. Drag fields onto the **Rows**, **Columns** and **Values** tiles on the Marks card.

On Server or Cloud, an admin must first safe-list this URL:

```
https://guido-riebeek-yolo2.github.io/tableau_table_visual/index.html
```

> [!WARNING]
> Removing the extension from a sheet deletes its settings. Export them first: Format Extension › **Import / export**.

</details>

<details>
<summary>How do I add fields to rows, columns and values?</summary>

Drag them onto the extension's tiles on the **Marks card**, not Tableau's own Rows and Columns shelves.

| Tile | Takes | Max | Result |
|---|---|---|---|
| **Rows** | Dimensions | 10 | Row headers, outer to inner |
| **Columns** | Dimensions | 10 | Column headers, outer to inner |
| **Values** | Measures | 30 | The numbers in the grid |
| **Fields** | Both | 30 | Available in the field list, but not on the grid yet |

**Measure Names** starts as the outermost field on Columns. Drag it anywhere on rows or columns, for example to Rows to show measures underneath each other.

</details>

<details>
<summary>How do I offer extra fields that viewers can add themselves?</summary>

Put them on the **Fields** tile. They appear in the field list on the left of the grid.

- **Dimensions are expensive.** Each one multiplies the data by its number of values, even when it isn't on the grid. Avoid large fields such as players or transactions.
- **Measures are cheap.**

</details>

<details>
<summary>How do I set the layout viewers start with?</summary>

1. Arrange the grid while editing the sheet. The layout saves itself: field order, pages, sorting, totals, grouping, open groups, decimals and collapsed shelves.
2. Save and publish the workbook.

Measures you hide by clicking their pill are not saved. Drag them to the field list instead.

To start over: Format Extension › **Layout** › **Back to Marks card arrangement**.

</details>

## Use the grid

Viewer changes last while the view is open. **Reset layout** goes back to the author's version.

<details>
<summary>How do I move, add or remove fields?</summary>

| To | Do this |
|---|---|
| Move a field | Drag its pill between shelves, or straight onto the grid's row or column headers. An orange marker shows where it lands. |
| Add a field | Drag it from the field list onto a shelf or the grid. |
| Remove a field | Drag it to the field list. Its values are then combined using the [total rules](#set-up-totals). |
| Reorder measures | Drag them within the Values shelf. |
| Hide a measure for now | Click its pill on the Values shelf. Click again to show it. |

Shelves not visible? Click the arrow next to **Layout** in the toolbar.

</details>

<details>
<summary>How do I split the grid into pages?</summary>

Drag a dimension onto the **Pages** shelf. You get one page per value, with a bar above the grid to switch pages. Two or more fields give one page per combination.

Totals are calculated per page. Excel export creates one worksheet per page.

</details>

<details>
<summary>How do I sort?</summary>

**Quick sort:** click the sort button in a header. Each click moves to the next option.

- Value column: largest first, smallest first, off.
- Field: A to Z, Z to A, Tableau sort order, Tableau sort order (reversed), off.

**Sort by several things:** use **Sort grid** in the toolbar to add, reorder and remove levels.

- **Tableau sort order** follows the sort set on the field in Tableau, including manual sorts. If it comes out upside down, pick the reversed option.
- With **Group rows** on, rows are sorted inside their group, and groups by their subtotal. With it off, all rows are sorted as one flat list and subtotals are hidden.

</details>

<details>
<summary>How do I group rows and open or close groups?</summary>

- **Group rows** merges repeated row labels into one label per group.
- **Expand rows** shows one row per group with a + to open it. It needs Group rows on and at least two row fields.

Use the button in a row field's header to expand or collapse all its groups at once.

</details>

<details>
<summary>How do I add totals and subtotals?</summary>

1. Click **Totals** in the toolbar.
2. Tick **Grand total** or **Subtotals per [field]**, for rows, columns or both. Subtotals need another field inside that field.
3. Choose the position of each: top or bottom for rows, left or right for columns.
4. Under **Metrics included**, untick measures you don't want totalled. Rows and columns are set separately.

Total blank? The measure has no correct way to add up yet. The author can [set a total rule](#set-up-totals).

</details>

<details>
<summary>How do I show more or fewer decimals?</summary>

Use the **.00→.0** and **.0→.00** buttons in the toolbar. They change all measures at once, up to 6 decimals either way. Authors can set decimals per measure under [number formats](#format-the-grid).

</details>

<details>
<summary>How do I copy values?</summary>

1. Click a value cell. **Ctrl/Cmd+click** adds cells, **Shift+click** selects a range, **Esc** clears.
2. Press **Ctrl/Cmd+C** or click **Copy n cells**.

Values are copied as displayed, without headers. In Tableau Desktop use the button, because Ctrl+C may copy the whole sheet.

</details>

<details>
<summary>How do I export to Excel?</summary>

Click **Export to Excel**. The arrow next to it has both options:

| Option | What you get |
|---|---|
| **Export all rows** (default) | Every group expanded, with Excel's + and − buttons to fold them. Needs Group rows on and two or more row fields; otherwise the button exports the grid as shown. |
| **Export as shown** | Only what is on screen. Collapsed groups stay collapsed. |

Above 100,000 rows the grid asks before it exports. The most it can export is 500,000 rows; filter the data first if there are more.

Both keep your layout, sorting, totals and number formats, and export real Excel numbers. Colours and fonts are not exported.

</details>

<details>
<summary>Keyboard shortcuts</summary>

Use Tab to select a field pill first.

| Key | Effect |
|---|---|
| Left / Right | Move within the shelf |
| Down | Columns → Rows → Pages. From the field list: add to Rows |
| Up | Pages → Rows → Columns. From the field list: add to Columns, or a measure to Values |
| Enter | From the field list: add to Rows, or a measure to Values |
| Delete / Backspace | Remove to the field list |
| Space / Enter on a measure in Values | Hide or show it |
| Esc | Cancel a drag |

</details>

## Format the grid

<details>
<summary>How do I open the format panel?</summary>

While editing the sheet, click **Format Extension** on the Marks card. Changes preview live.

- **Save** keeps them. Then save and publish the workbook.
- **Cancel** undoes everything since you opened the panel.
- **Reset to defaults** resets **all** settings, including number formats, total calculations and parameter names.

</details>

<details>
<summary>How do I change fonts, colours and spacing?</summary>

| Section | Controls |
|---|---|
| **Font** | Font, size and text colour of the whole grid |
| **Field names** | Colour and style of the field names in the header corner |
| **Column headers**, **Row labels** | Background, text colour, style, alignment |
| **Cells** | Background, style, alignment, row banding |
| **Totals** | Background, text colour and style, separately for subtotals and grand totals |
| **Lines and spacing** | Grid lines, group dividers, compact / normal / roomy |

</details>

<details>
<summary>How do I change number formats?</summary>

1. Open **Number formats** and choose the **Measure**.
2. Set **Format**:
   - **Automatic (Tableau)**: the format set in Tableau.
   - **Number**: decimals, K/M/B units, prefix (such as €), suffix, thousands separator, negative style.
   - **Percentage**: 0.123 shows as 12.3%. Change **Percent sign** to `pp` for percentage points.
3. Check the example line, then **Save**.

The format also applies to totals, tooltips, copy and Excel export.

</details>

<details>
<summary>How do I colour positive and negative values?</summary>

In **Number formats**, choose the measure and tick **Positive text**, **Negative text**, **Positive background** or **Negative background**, then pick a colour. This works with any format, including Automatic. Zero is never coloured.

</details>

<details>
<summary>How do I change date formats?</summary>

Open **Date formats** and pick a pattern per date field.

- Only real date fields are listed. Date parts such as `YEAR()` and dates stored as text keep their own format.
- Formats only change the label. Showing daily dates as "Q1 2026" repeats the label; it doesn't combine the days. Use the right date level in Tableau for that.

</details>

<details>
<summary>How do I copy settings to another sheet?</summary>

1. Open **Import / export** and tick the parts to copy.
2. Click **Copy settings** or **Download file**.
3. On the other sheet, open the same section and tick the same parts. Paste and click **Import pasted**, or use **Load file…**.
4. Click **Save**.

Number formats, date formats and total rules are matched by field name, so the other sheet needs fields with the same names.

</details>

## Set up totals

Tableau supplies the normal cells. The extension calculates subtotals, grand totals, closed groups, and cells where a dimension was removed. If a measure has no rule for this, those cells stay blank and a notice names the measure.

<details>
<summary>Which total rule do I need?</summary>

Set it under Format Extension › **Total calculations** › **Measure** › **Totals use**.

| Measure | Rule |
|---|---|
| SUM, COUNT, MIN, MAX | None needed, works automatically |
| Calculation that can be added up | **Sum** |
| Calculation that needs the smallest or largest value | **Minimum** or **Maximum** |
| Ratio or average (Margin, Avg Bet, Hold %) | **Ratio of two measures** |
| Distinct count of a small field (operators) | **Count distinct of a field** |
| Distinct count of a large field (players) | **From LOD measures** |
| Month-to-month change | **Difference** or **Percentage difference from adjacent period** |
| Should never be totalled | **Leave blank** |

AVG, MEDIAN, ATTR and AGG measures are blank until you set a rule.

</details>

<details>
<summary>How do I total a ratio or average?</summary>

Example: Margin = GGR Eur ÷ Bet Eur.

1. Put **GGR Eur** and **Bet Eur** on the Fields tile, unless they are already on the sheet.
2. In **Total calculations**, choose **Margin** and set **Totals use** to **Ratio of two measures**.
3. Numerator: GGR Eur. Denominator: Bet Eur.
4. Optional: hide measures on the Fields tile from viewers by ticking them under **Used for totals only**.
5. Click **Save**.

Totals are now total GGR ÷ total Bet, not a sum or average of margins.

</details>

<details>
<summary>How do I total a distinct count?</summary>

**Small fields, such as operators**

1. Put the counted field (Operator) on the Fields tile.
2. `CNTD(Operator)` now works automatically. For a calculation, choose **Count distinct of a field** and pick Operator.

This adds a data row per operator, so other ratios or averages on the sheet will need a total rule too.

**Large fields, such as players**

1. Create one helper measure per total level that excludes the fields being totalled:

   ```
   Subtotal per Grid Level 1:  MIN({EXCLUDE [Grid Level 2] : COUNTD([Player])})
   Grand total:                MIN({EXCLUDE [Grid Level 1], [Grid Level 2] : COUNTD([Player])})
   ```
2. Put the helpers on the Fields tile.
3. Choose **From LOD measures**, add each helper and tick the fields it excludes.

Use MIN, MAX or ATTR around the LOD, never SUM. Totals without a matching helper stay blank.

> [!NOTE]
> Summing Daily Actives counts a player once per day or operator. That is fine for "active days". For unique players, use the LOD method.

</details>

<details>
<summary>How do I show month-to-month differences?</summary>

Use this instead of relying on a `LOOKUP` table calculation, which doesn't follow when viewers collapse rows.

1. Keep the source (**Bet Eur**) and the output measure (**Bet Eur Diff**) on the sheet. The source can sit on the Fields tile. The output can be your existing table calculation.
2. In **Total calculations**, choose **Bet Eur Diff** and set **Totals use** to **Difference from adjacent period**.
3. Source measure: Bet Eur. Across: Calendar Month.
4. Offset: **1** if months run newest first, **-1** if oldest first. Both compare with the previous month.
5. Click **Save**.

For a percentage, use **Percentage difference from adjacent period** and set the number format to Percentage.

- The cell is blank when there is no month to compare with, the previous value is zero (percentages), or Calendar Month isn't on the grid.
- With Year above Month on the same axis, the comparison restarts each year.
- A month missing for one row counts as zero. Months filtered out of the sheet can't be compared.
- The source needs a Sum, Minimum, Maximum, Ratio or Count distinct rule.

</details>

## Use parameters

<details>
<summary>How do I show the parameter's value as the field name?</summary>

This is automatic for fields with **Grid Level** or **Metric Selector** in their name. Grid Level 1 shows as "Operator" when the parameter is set to Operator.

- The parameter is found by name: it must contain the field's name, for example `Kp.03 Grid Level 1 (P)`. If several match, the shortest name wins.
- Wrong one? Choose it under Format Extension › **Parameter names**, or pick **Don't rename**.
- When the parameter is "None", "-", "n/a" or empty, the field disappears from the grid. It returns to the same place when the value changes.

</details>

<details>
<summary>How do I write a metric selector calculation?</summary>

Aggregate **inside** each branch:

```
CASE [Kp.06 Metric Selector (P)]
WHEN 6 THEN SUM([Bet Eur])
WHEN 7 THEN SUM([Bet Eur]) / SUM([Bet Qty])
END
```

Without the SUMs, Tableau divides on every data row and adds up the results, so ratios are wrong even in normal cells. The extension can't fix that.

Switching an existing calculation to this form renames the field from `SUM(...)` to `AGG(...)`, so its saved settings must be set again.

</details>

<details>
<summary>How do I set totals and formats per metric in a selector?</summary>

Example: Kp.06 has mostly sums, plus Avg Bet Eur and Margin.

1. Put the ratio inputs (**Bet Eur**, **Bet Qty**, **GGR Eur**) on the Fields tile and tick them under **Used for totals only**.
2. In **Total calculations**, choose the selector. It's listed under the parameter's current value. Set each line using **Applies to**:
   - All values (default): **Sum**
   - Avg Bet Eur: **Ratio of two measures**, Bet Eur ÷ Bet Qty
   - Margin: **Ratio of two measures**, GGR Eur ÷ Bet Eur
3. Do the same in **Number formats**, for example Margin as Percentage with 1 decimal.
4. Click **Save**, then save and publish the workbook.

This needs a parameter with a list of values.

> [!WARNING]
> Settings are tied to the parameter's value (such as 7), not its display name. Renaming is safe. Renumbering moves settings to the wrong metric.

</details>

## Reference

<details>
<summary>What is saved, and for whom?</summary>

| What | Saved | Viewers |
|---|---|---|
| Layout, sorting, totals, decimals | Automatically while an author edits | Start from it on every visit. Their own changes last for the session. |
| Format panel settings | When the author clicks Save | See them, can't change them |
| Measures hidden by clicking, current page | Never | Session only |

Authors must also save and publish the workbook. All settings belong to that one sheet.

</details>

<details>
<summary>What are the limitations?</summary>

- **Size:** all the sheet's data loads in the browser. Tens of thousands of cells or more get slow, and very large sheets are cut off with a notice. Add filters.
- **Subscriptions:** image and PDF subscriptions don't show the grid. Excel subscriptions contain Tableau's raw data, without the grid's layout, totals or formatting. Use a separate native crosstab sheet for subscriptions.
- **Totals** only use data on the sheet, so ratios, averages and distinct counts need a rule.
- **Updates:** new versions reach every workbook automatically. Only a changed `.trex` file means removing and re-adding the extension.

</details>

<details>
<summary>Something isn't working</summary>

| Problem | Fix |
|---|---|
| Totals are blank, "... can't be added up" | Set a rule under **Total calculations**. |
| Total of an average or ratio is far too high | The rule is Sum. Use **Ratio of two measures**. |
| A selector's ratio is wrong in normal cells | Put the SUMs inside the CASE. See [Use parameters](#use-parameters). |
| Settings disappeared after changing a calculation | The field name changed, for example `SUM(...)` to `AGG(...)`. Set them again. |
| Per-metric settings apply to the wrong metric | The parameter's values were renumbered. Check each one under **Applies to**. |
| "Subtotals are hidden..." or "Expand rows works on grouped rows" | Turn on **Group rows**. |
| "... match several parameters" | Choose one under **Parameter names**. |
| Field shows its own name, not the parameter value | Its name must contain "Grid Level" or "Metric Selector", and the parameter's name must contain the field's name. |
| "Only the first N rows were loaded" | Add filters, or remove dimensions from the Fields tile. |
| "Some fields could not be read from the sheet" | Send the field names in the notice to the maintainer. |
| Format Extension button is missing | It only shows while editing the sheet. |
| Viewers don't see my layout | Save and publish the workbook. |
| "Couldn't load the Tableau library" or "Add this as a viz extension" | Add it on the Marks card of a worksheet, not as a dashboard extension. |

</details>
