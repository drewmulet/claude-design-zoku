# Z EnMS — NASA HDD/CDD, Temperature Page, and Normalized Property Comparison Plan

**Purpose:** Add a robust temperature index and weather-normalized comparison layer to the existing Z EnMS app.

**Scope:**  
- Daily NASA POWER weather sync  
- HDD/CDD calculation  
- Property-level Temperature page  
- New `Raw Comparison` / `Normalized Comparison` tabs inside the existing property Comparison page  
- Address-based latitude/longitude lookup during property creation and edit  
- Backup/restore support  
- Claude Code-ready implementation instructions  

**Recommended implementation model:** Claude Sonnet 4.5 or Claude Sonnet 4.6 in Claude Code.

---

## 1. Current repo findings

### 1.1 App stack

The app is a Vite + React + TypeScript + Supabase + Recharts app.

Relevant dependencies already exist:

- React Router
- Supabase client
- Recharts
- Radix Tabs via `@radix-ui/react-tabs`
- Vitest
- XLSX upload support

No new charting library is needed.

### 1.2 Routing

Current property routes live in:

```text
src/App.tsx
```

Current property routes include:

```text
/properties/:propertyId/dashboard
/properties/:propertyId/meters
/properties/:propertyId/usage
/properties/:propertyId/operational
/properties/:propertyId/comparison
/properties/:propertyId/experimental
```

Add:

```text
/properties/:propertyId/temperature
```

### 1.3 Property tabs

Property navigation lives in:

```text
src/components/AppShell.tsx
```

The app already switches between:

```text
Meters
Usage
```

based on `property_type`.

Add a new property-level tab:

```text
Temperature
```

Recommended tab order:

```text
Dashboard | Meters/Usage | Operational | Comparison | Temperature | Experimental
```

### 1.4 Property creation

Property creation and edit UI live in:

```text
src/pages/Properties.tsx
```

Current add-property form has:

```text
Name *
City *
Country *
Address
Opening Year
Property Color
```

Address is currently optional. The insert allows:

```ts
address: addForm.address.trim() || null
```

Change this so address is required for new properties.

### 1.5 Geocoding

The repo currently has no geocoding code and no geocoding provider dependency.

There is an external Google Maps search link for display, but that is not geocoding and does not store coordinates.

### 1.6 Property data hook

Main property data hook:

```text
src/hooks/usePropertyData.ts
```

It loads:

- `properties`
- `meter_groups`
- `monthly_outputs`
- `annual_outputs`
- `kpi_outputs`

It also subscribes to realtime updates for property-scoped tables.

Create a separate hook for weather:

```text
src/hooks/useWeatherData.ts
```

Do not add weather logic directly into `usePropertyData()` at first.

### 1.7 Comparison page

Current comparison page:

```text
src/pages/property/Comparison.tsx
```

It currently handles the main comparison experience and loads:

- active properties
- selected property IDs
- annual outputs
- KPI outputs
- meter groups
- monthly outputs
- hot water factor

It does not currently use `Tabs`.

The requested change should happen inside this page:

```text
Raw Comparison | Normalized Comparison
```

Use real tabs, not a toggle.

### 1.8 Meters page pattern

Current meters page:

```text
src/pages/property/Meters.tsx
```

It already separates raw readings from derived monthly estimates.

The requested Comparison tab switch should follow the same idea:

```text
Raw Comparison = existing comparison content
Normalized Comparison = HDD/CDD and weather-normalized comparison content
```

---

## 2. Final product design

## 2.1 Two different Temperature-related areas

There are two separate user experiences:

### A. Property-level Temperature page

Route:

```text
/properties/:propertyId/temperature
```

Purpose:

- Show the selected property’s NASA weather data
- Show raw daily and monthly HDD/CDD
- Show property-specific normalized energy analysis
- Manage address, coordinates, sync, and settings

### B. Comparison-level Normalized Comparison tab

Route stays:

```text
/properties/:propertyId/comparison
```

Tabs inside the page:

```text
Raw Comparison
Normalized Comparison
```

Purpose:

- Compare selected properties by HDD and CDD
- Compare selected properties by weather-normalized energy metrics
- Keep existing comparison intact as `Raw Comparison`

---

## 3. Data source approach

## 3.1 NASA POWER role

Use NASA POWER as the weather source for daily mean temperature.

Target parameter:

```text
T2M
```

Use daily data.

The app should not treat NASA sync as a one-time import. It must:

- backfill from property opening year
- sync missing days
- update every day
- catch up after downtime
- never create future weather rows
- use new future dates only after those dates are available from NASA

### NASA availability rule

Default sync end date:

```ts
today - 2 days
```

Reason: daily NASA data may not be available immediately. The 2-day lag reduces failed syncs.

Make this configurable in code:

```ts
const NASA_AVAILABILITY_LAG_DAYS = 2;
```

Claude Code must verify the current official NASA POWER API endpoint and parameters before coding the Edge Function.

---

## 4. Address and coordinate design

## 4.1 Make address required

In `src/pages/Properties.tsx`, change add-property validation from:

```ts
if (!addForm.name.trim() || !addForm.city.trim() || !addForm.country.trim()) return;
```

to:

```ts
if (
  !addForm.name.trim() ||
  !addForm.city.trim() ||
  !addForm.country.trim() ||
  !addForm.address.trim()
) return;
```

Update the UI label:

```text
Address *
```

Update placeholder:

```text
Full street address
```

Update button disabled logic to include address.

### Edit form

Address should also be required when editing a property.

For existing properties with no address, allow loading them, but block saving until address is added.

## 4.2 Add coordinates to properties

Migration:

```sql
alter table properties
add column if not exists latitude numeric,
add column if not exists longitude numeric,
add column if not exists geocoded_address text,
add column if not exists geocoded_at timestamptz,
add column if not exists geocoding_provider text,
add column if not exists geocoding_confidence text;
```

## 4.3 Geocoding should run server-side

Do not geocode from the browser.

Add a Supabase Edge Function:

```text
supabase/functions/geocode-property-address/index.ts
```

Input:

```json
{
  "property_id": "uuid",
  "address": "full address",
  "city": "city",
  "country": "country",
  "country_code": "NL"
}
```

Output:

```json
{
  "success": true,
  "latitude": 52.0000,
  "longitude": 4.0000,
  "formatted_address": "Full verified address",
  "provider": "configured_provider",
  "confidence": "high"
}
```

## 4.4 Geocoding provider

The repo has no provider today.

Use a provider abstraction:

```text
src/lib/geocoding.ts
```

For the Edge Function, use environment variables:

```text
GEOCODING_PROVIDER
GEOCODING_API_KEY
```

Recommended provider options:

- Google Geocoding API
- Mapbox Geocoding API
- OpenCage Geocoding API

Do not hard-code a provider key in React.

Do not use a public browser key.

Claude Code must verify the chosen provider’s official docs before implementation.

## 4.5 Geocoding flow

### New property creation

1. User enters required address, city, and country.
2. App creates property.
3. App calls `geocode-property-address`.
4. Edge Function updates `properties.latitude` and `properties.longitude`.
5. App creates default `property_settings`.
6. App creates default `property_weather_settings`.
7. App routes user to dashboard or Temperature page.
8. Temperature page can backfill NASA weather.

If geocoding fails:

- property can still be created
- show warning toast
- Temperature page shows “Coordinates missing”
- admin can retry geocoding later

### Existing property edit

When address/city/country changes:

1. Save address fields.
2. Call geocode Edge Function.
3. Update coordinates.
4. Mark weather sync as stale.
5. Prompt user to resync NASA weather.

---

## 5. Database weather schema

## 5.1 `property_weather_settings`

```sql
create table if not exists property_weather_settings (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties(id) on delete cascade,

  source text not null default 'NASA_POWER',
  nasa_parameter text not null default 'T2M',
  nasa_community text not null default 'SB',
  time_standard text not null default 'UTC',

  degree_day_base_c numeric not null default 18,

  sync_enabled boolean not null default true,
  sync_status text not null default 'not_synced',
  last_sync_start date,
  last_sync_end date,
  last_synced_at timestamptz,
  last_sync_error text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  unique(property_id)
);
```

## 5.2 `weather_daily_observations`

```sql
create table if not exists weather_daily_observations (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties(id) on delete cascade,

  source text not null default 'NASA_POWER',
  observation_date date not null,

  temperature_mean_c numeric,
  hdd numeric not null default 0,
  cdd numeric not null default 0,
  degree_day_base_c numeric not null default 18,

  raw_payload jsonb,
  fetched_at timestamptz not null default now(),

  unique(property_id, source, observation_date, degree_day_base_c)
);
```

## 5.3 `weather_monthly_indices`

```sql
create table if not exists weather_monthly_indices (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties(id) on delete cascade,

  year int not null,
  month int not null check (month between 1 and 12),

  avg_temperature_c numeric,
  hdd numeric not null default 0,
  cdd numeric not null default 0,
  degree_day_base_c numeric not null default 18,

  days_count int not null default 0,
  expected_days int not null,
  coverage_pct numeric not null default 0,

  source text not null default 'NASA_POWER',
  calculated_at timestamptz not null default now(),

  unique(property_id, year, month, degree_day_base_c, source)
);
```

## 5.4 Optional later table: `weather_normalization_models`

Do not build this in version 1 unless the rest is stable.

```sql
create table if not exists weather_normalization_models (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties(id) on delete cascade,

  energy_type text not null,
  model_type text not null default 'linear_hdd_cdd',

  baseline_start_year int not null,
  baseline_end_year int not null,

  intercept numeric,
  hdd_coefficient numeric,
  cdd_coefficient numeric,
  r2 numeric,

  months_used int not null default 0,
  status text not null default 'draft',

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

---

## 6. Weather sync functions

## 6.1 `sync-weather-index`

Path:

```text
supabase/functions/sync-weather-index/index.ts
```

Purpose:

Sync one property from NASA POWER.

Input:

```json
{
  "property_id": "uuid",
  "start": "2021-01-01",
  "end": "2026-05-13",
  "force": false
}
```

Rules:

- Read property coordinates from `properties`.
- Block sync if coordinates are missing.
- Read base temperature from `property_weather_settings`.
- Default base = 18°C.
- Default start:
  - if weather rows exist: latest stored date + 1 day
  - else: Jan 1 of property opening year
  - else: Jan 1 of current year
- Default end = today minus 2 days.
- Never fetch or insert future dates.
- If `force = false`, fetch missing dates only.
- If `force = true`, overwrite selected range.
- Upsert daily rows.
- Recalculate affected monthly rows.
- Update sync status.
- Never call `recalculateProperty()`.
- Never touch `monthly_outputs`, `annual_outputs`, or `kpi_outputs`.

Return:

```json
{
  "success": true,
  "property_id": "uuid",
  "source": "NASA_POWER",
  "daily_rows_upserted": 120,
  "monthly_rows_recalculated": 5,
  "start": "2026-01-01",
  "end": "2026-05-11"
}
```

## 6.2 `sync-weather-all-properties`

Path:

```text
supabase/functions/sync-weather-all-properties/index.ts
```

Purpose:

Daily scheduled sync for all active properties.

Rules:

- Select active properties.
- Skip properties with missing coordinates.
- Skip properties with `sync_enabled = false`.
- Look back 7 days during each sync.
- Default end = today minus 2 days.
- Never insert future rows.
- Never touch energy data.

---

## 7. Calculation library

Add:

```text
src/lib/weather-normalization.ts
```

Functions:

```ts
export function calculateDailyDegreeDays(
  temperatureMeanC: number,
  baseC = 18
) {
  return {
    hdd: Math.max(0, baseC - temperatureMeanC),
    cdd: Math.max(0, temperatureMeanC - baseC),
  };
}

export function safeDivide(
  numerator: number | null | undefined,
  denominator: number | null | undefined
) {
  if (numerator == null || denominator == null || denominator <= 0) return null;
  const value = numerator / denominator;
  return Number.isFinite(value) ? value : null;
}

export function getWeatherMetricForEnergyType(
  energyType: string
): 'hdd' | 'cdd' | 'none' | 'optional' {
  if (energyType === 'Gas') return 'hdd';
  if (energyType === 'District Heating') return 'hdd';
  if (energyType === 'Heating (Total)') return 'hdd';
  if (energyType === 'District Cooling') return 'cdd';
  if (energyType === 'Electricity') return 'optional';
  return 'none';
}
```

Rules:

- Gas, District Heating, Heating Total → HDD
- District Cooling → CDD
- Electricity → optional
- Water → raw only
- Hot Water → raw only
- Never return `NaN`
- Never return `Infinity`

Add tests:

```text
src/lib/weather-normalization.test.ts
```

---

## 8. Weather hook

Add:

```text
src/hooks/useWeatherData.ts
```

Return:

```ts
{
  loading,
  settings,
  dailyWeather,
  monthlyWeather,
  annualWeather,
  syncWeather,
  reload
}
```

Load:

- `property_weather_settings`
- `weather_daily_observations`
- `weather_monthly_indices`

Subscribe to:

- `property_weather_settings`
- `weather_daily_observations`
- `weather_monthly_indices`

Do not merge this into `usePropertyData()` in version 1.

---

## 9. Property Temperature page

Add:

```text
src/pages/property/Temperature.tsx
```

## 9.1 Header

```text
Temperature Index
NASA POWER · HDD/CDD · Weather-normalized energy
```

Actions:

```text
Sync now
Settings
Export CSV
```

## 9.2 Tabs

```text
Overview
Raw Weather Data
Normalized Energy
Sync & Settings
```

## 9.3 Overview

Cards:

| Card | Shows |
|---|---|
| Source | NASA POWER |
| Last synced | timestamp |
| Coverage | valid days / expected days |
| Base temperature | 18°C |
| Current-year HDD | annual HDD |
| Current-year CDD | annual CDD |

Charts:

- Monthly average temperature
- Monthly HDD
- Monthly CDD
- Selected energy type with weather overlay

## 9.4 Raw Weather Data

Monthly table:

| Year | Month | Avg temp °C | HDD | CDD | Days | Coverage |
|---:|---:|---:|---:|---:|---:|---:|

Daily table:

| Date | Mean temp °C | HDD | CDD | Source |
|---|---:|---:|---:|---|

## 9.5 Normalized Energy

Controls:

```text
Energy type
Year range
Metric
```

Metric options:

```text
Raw consumption
kWh/HDD
kWh/CDD
kWh/m²/HDD
kWh/m²/CDD
kWh/RN/HDD
kWh/RN/CDD
Weather overlay
```

Do not show invalid defaults for Water or Hot Water.

## 9.6 Sync & Settings

Fields:

```text
Address
Latitude
Longitude
Degree-day base temperature
NASA parameter
Time standard
Sync enabled
Last sync status
Last sync error
```

Actions:

```text
Retry geocoding
Save settings
Sync missing days
Backfill from opening year
Force resync range
```

---

## 10. Comparison page redesign

## 10.1 Required tab structure

In:

```text
src/pages/property/Comparison.tsx
```

Add real tabs:

```text
Raw Comparison
Normalized Comparison
```

Use existing Tabs components:

```ts
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
```

New state:

```ts
const [comparisonView, setComparisonView] = useState<'raw' | 'normalized'>('raw');
```

Structure:

```tsx
<Tabs value={comparisonView} onValueChange={(v) => setComparisonView(v as 'raw' | 'normalized')}>
  <TabsList>
    <TabsTrigger value="raw">Raw Comparison</TabsTrigger>
    <TabsTrigger value="normalized">Normalized Comparison</TabsTrigger>
  </TabsList>

  <TabsContent value="raw">
    {/* existing comparison page content */}
  </TabsContent>

  <TabsContent value="normalized">
    {/* new HDD/CDD comparison content */}
  </TabsContent>
</Tabs>
```

## 10.2 Raw Comparison

Raw Comparison is the current page.

Do not change its logic except where needed to wrap it in `TabsContent`.

Keep:

- existing property selector
- existing year selector
- annual chart
- per m² chart
- per RN chart
- leaderboard
- Studio
- detail table
- CSV export

## 10.3 Normalized Comparison

Normalized Comparison is a new sub-page inside Comparison.

It should compare selected properties by:

### Weather-only metrics

```text
HDD
CDD
Average temperature
Weather coverage %
```

### Weather-normalized energy metrics

```text
kWh/HDD
kWh/CDD
kWh/m²/HDD
kWh/m²/CDD
kWh/RN/HDD
kWh/RN/CDD
```

## 10.4 Reuse selected properties and years

The normalized tab should reuse the same selected properties as the raw tab.

If possible, use the same year filters too.

This avoids duplicated state and user confusion.

## 10.5 Extend comparison data loading

Current comparison `otherPropertyData` shape should become:

```ts
Record<string, {
  annuals: any[];
  kpis: any[];
  years: number[];
  groups: any[];
  monthly: any[];
  hwFactor: number;
  weatherMonthly: any[];
}>
```

Inside the existing `loadOther()` loop, add:

```ts
const weatherRes = await supabase
  .from('weather_monthly_indices')
  .select('*')
  .eq('property_id', pid);
```

Store:

```ts
weatherMonthly: weatherRes.data || []
```

For the current property, use:

```ts
const { monthlyWeather } = useWeatherData(propertyId);
```

Helper:

```ts
const getWeatherMonthly = (pid: string) =>
  pid === propertyId ? monthlyWeather : (otherPropertyData[pid]?.weatherMonthly || []);
```

## 10.6 Add weather helpers

```ts
const getMonthlyWeather = (pid: string, year: number, month: number) => {
  return getWeatherMonthly(pid).find(w => w.year === year && w.month === month) ?? null;
};

const getAnnualWeather = (pid: string, year: number) => {
  const rows = getWeatherMonthly(pid).filter(w => w.year === year);
  const hdd = rows.reduce((s, r) => s + (r.hdd ?? 0), 0);
  const cdd = rows.reduce((s, r) => s + (r.cdd ?? 0), 0);
  const coveragePct = rows.length
    ? rows.reduce((s, r) => s + (r.coverage_pct ?? 0), 0) / rows.length
    : null;

  const validTempRows = rows.filter(r => r.avg_temperature_c != null);
  const avgTemp = validTempRows.length
    ? validTempRows.reduce((s, r) => s + Number(r.avg_temperature_c), 0) / validTempRows.length
    : null;

  return { hdd, cdd, avgTemp, coveragePct };
};
```

## 10.7 Normalized metric helper

```ts
const getWeatherNormalizedValue = (
  pid: string,
  energyType: string,
  year: number,
  month: number | null,
  metric: string
): number | null => {
  const energy = month === null
    ? getConsumption(pid, energyType, year)
    : getMonthlyConsumption(pid, energyType, year, month);

  const weather = month === null
    ? getAnnualWeather(pid, year)
    : getMonthlyWeather(pid, year, month);

  if (!weather) return null;

  if (metric === 'hdd') return month === null ? weather.hdd : weather.hdd;
  if (metric === 'cdd') return month === null ? weather.cdd : weather.cdd;
  if (metric === 'avg_temp') return month === null ? weather.avgTemp : weather.avg_temperature_c ?? null;

  if (metric === 'kwh_per_hdd') return safeDivide(energy, weather.hdd);
  if (metric === 'kwh_per_cdd') return safeDivide(energy, weather.cdd);

  const perM2 = getKpiValue(pid, energyType, year, 'per_m2');
  const perRN = getKpiValue(pid, energyType, year, 'per_room_night');

  if (metric === 'per_m2_per_hdd') return safeDivide(perM2, weather.hdd);
  if (metric === 'per_m2_per_cdd') return safeDivide(perM2, weather.cdd);
  if (metric === 'per_rn_per_hdd') return safeDivide(perRN, weather.hdd);
  if (metric === 'per_rn_per_cdd') return safeDivide(perRN, weather.cdd);

  return null;
};
```

Refine monthly `perM2` and `perRN` later if needed. Version 1 can use annual KPI / annual weather for yearly comparison and raw monthly energy / monthly weather for monthly charting.

## 10.8 Normalized Comparison UI

### Top controls

```text
Metric
Energy type
Year range
Property selection
```

Metric groups:

```text
Weather
- HDD
- CDD
- Average temperature
- Weather coverage %

Weather-normalized energy
- kWh/HDD
- kWh/CDD
- kWh/m²/HDD
- kWh/m²/CDD
- kWh/RN/HDD
- kWh/RN/CDD
```

### KPI cards

For selected year:

| Card | Shows |
|---|---|
| Highest HDD | property name + value |
| Highest CDD | property name + value |
| Lowest kWh/HDD | property name + value |
| Lowest kWh/CDD | property name + value |
| Missing weather data | count of properties |

### Charts

1. Annual HDD by property
2. Annual CDD by property
3. HDD vs CDD scatter by property
4. Selected normalized metric by year
5. Monthly normalized metric chart

### Detail table

Rows:

```text
Property
Year
HDD
CDD
Avg temp
Coverage
Selected energy type
Raw consumption
kWh/HDD
kWh/CDD
```

### CSV export

Add export for Normalized Comparison.

Filename:

```text
zoku-ems-normalized-comparison-YYYY-MM-DD.csv
```

## 10.9 Warnings

Show warnings when:

| Situation | Message |
|---|---|
| No coordinates | “Coordinates missing. Add address or retry geocoding.” |
| No NASA sync | “Weather data has not been synced for this property.” |
| Low coverage | “Weather coverage below 95%. Interpret this result carefully.” |
| Invalid denominator | “No HDD/CDD available for this metric.” |
| Water selected | “Water is not weather-normalized by default.” |
| Hot Water selected | “Hot Water is not weather-normalized by default.” |
| Electricity selected | “Electricity may include non-weather loads. Treat this as an overlay, not proof of weather sensitivity.” |

Add this page note:

```text
Weather-normalized comparison is best used to compare a property against itself over time. Cross-property comparisons can still be affected by building design, systems, occupancy, and operations.
```

---

## 11. Dashboard integration

Add one compact card to:

```text
src/pages/property/Dashboard.tsx
```

Card:

```text
Weather Normalization
HDD this year: X °C-days
CDD this year: Y °C-days
Synced through: YYYY-MM-DD
Open Temperature
```

No major dashboard refactor.

Raw energy remains the default.

---

## 12. Backup and restore

Update backup/restore to include:

```text
property_weather_settings
weather_daily_observations
weather_monthly_indices
weather_normalization_models
```

Rules:

- Weather data is optional.
- If weather rows exist, include them.
- Restore weather rows with the property.
- Do not run standard recalculation for `monthly_usage` properties.
- Weather restore must not delete energy rows.
- Weather sync must never call `recalculateProperty()`.

The repo already has property-type-aware backup design due to the earlier monthly usage issue. Extend that logic, do not replace it.

---

## 13. Files to add

```text
src/pages/property/Temperature.tsx
src/hooks/useWeatherData.ts
src/lib/weather-normalization.ts
src/lib/weather-normalization.test.ts
src/lib/geocoding.ts
supabase/functions/geocode-property-address/index.ts
supabase/functions/sync-weather-index/index.ts
supabase/functions/sync-weather-all-properties/index.ts
supabase/migrations/[timestamp]_add_weather_and_geocoding.sql
```

Optional later:

```text
src/components/comparison/RawComparisonContent.tsx
src/components/comparison/NormalizedComparisonContent.tsx
src/components/temperature/WeatherCoverageBadge.tsx
src/components/temperature/WeatherSyncStatus.tsx
```

---

## 14. Files to modify

```text
src/App.tsx
src/components/AppShell.tsx
src/pages/Properties.tsx
src/pages/property/Comparison.tsx
src/pages/property/Dashboard.tsx
src/components/BackupManagerModal.tsx
src/integrations/supabase/types.ts
supabase/functions/create-backup/index.ts
supabase/functions/restore-backup/index.ts
```

---

## 15. Implementation order

Do not let Claude Code do this in one uncontrolled pass.

Use this order:

1. Migration: coordinates + weather tables.
2. Supabase generated types.
3. `weather-normalization.ts` + tests.
4. `geocode-property-address` Edge Function.
5. Make address required in `Properties.tsx`.
6. Call geocoding after create/edit.
7. `sync-weather-index` Edge Function.
8. `sync-weather-all-properties` Edge Function.
9. `useWeatherData.ts`.
10. Temperature page.
11. App route and AppShell tab.
12. Dashboard weather card.
13. Comparison page tabs:
    - wrap existing content as `Raw Comparison`
    - add `Normalized Comparison`
14. Backup/restore additions.
15. Full test/build pass.

---

## 16. Claude Code implementation prompt

Paste this into Claude Code.

```text
You are working in the existing Z EnMS repository.

This is a sensitive sustainability and energy-management app. Do not make broad rewrites. Do not delete, repurpose, or overload existing energy tables. Do not store weather data in monthly_outputs, annual_outputs, kpi_outputs, meters, or meter_groups.

Before coding, inspect and understand:
- src/App.tsx
- src/components/AppShell.tsx
- src/pages/Properties.tsx
- src/pages/property/Comparison.tsx
- src/pages/property/Meters.tsx
- src/pages/property/Dashboard.tsx
- src/pages/property/Temperature.tsx if it already exists
- src/hooks/usePropertyData.ts
- src/lib/reading-upload.ts
- src/lib/aggregation-engine.ts
- src/components/BackupManagerModal.tsx
- Supabase generated types
- Backup/restore functions and migrations

Main goal:
Add NASA POWER HDD/CDD weather data, a property-level Temperature page, and a new Normalized Comparison tab inside the existing Comparison page.

Important UI requirement:
The existing Comparison page must load as it does today, but that content must be placed under a new tab called “Raw Comparison”.
Add a second tab called “Normalized Comparison”.
Use real tabs, not a toggle.
The tab switching should follow the same general UX idea as the Meters page raw/derived data separation.

Address and geocoding requirement:
Each property must have an address.
In src/pages/Properties.tsx, make Address required for new properties and for edit save.
After property creation or address edit, call a server-side geocoding Edge Function to convert address/city/country into latitude and longitude.
Do not geocode in the browser.
Do not expose provider API keys in React.
Use GEOCODING_PROVIDER and GEOCODING_API_KEY environment variables.
Before coding provider-specific calls, verify the official docs for the chosen geocoding provider.

NASA requirement:
The app must access NASA data daily, not just save one old import.
It must:
- backfill from opening year
- sync missing days
- run daily sync for all active properties
- look back 7 days during daily sync
- use future data only when those dates have actually become available
- never create future weather rows
- default sync end = today minus 2 days
- never call recalculateProperty()
- never touch energy data

Database migration:
Add to properties:
- latitude numeric
- longitude numeric
- geocoded_address text
- geocoded_at timestamptz
- geocoding_provider text
- geocoding_confidence text

Create:
- property_weather_settings
- weather_daily_observations
- weather_monthly_indices
- optional weather_normalization_models only if safe and small

Weather settings:
- source default NASA_POWER
- nasa_parameter default T2M
- degree_day_base_c default 18
- sync_enabled default true
- sync status fields

Create pure library:
src/lib/weather-normalization.ts

Functions:
- calculateDailyDegreeDays(tempMeanC, baseC)
- safeDivide(numerator, denominator)
- aggregateMonthlyWeather(dailyRows)
- getWeatherMetricForEnergyType(energyType)
- normalizeEnergyByWeather(consumption, weatherMetricValue)

Rules:
- Gas, District Heating, Heating (Total) default to HDD
- District Cooling defaults to CDD
- Electricity is optional only
- Water and Hot Water are raw only by default
- Return null for invalid denominator
- Never return NaN or Infinity

Add Vitest tests for this file.

Create Edge Function:
supabase/functions/geocode-property-address/index.ts

Create Edge Function:
supabase/functions/sync-weather-index/index.ts

Create Edge Function:
supabase/functions/sync-weather-all-properties/index.ts

Create hook:
src/hooks/useWeatherData.ts

It should load:
- property_weather_settings
- weather_daily_observations
- weather_monthly_indices

It should return:
{
  loading,
  settings,
  dailyWeather,
  monthlyWeather,
  annualWeather,
  syncWeather,
  reload
}

It should subscribe to weather table changes.

Create property page:
src/pages/property/Temperature.tsx

Route:
src/App.tsx
/properties/:propertyId/temperature

AppShell:
Add Temperature tab.

Temperature page tabs:
- Overview
- Raw Weather Data
- Normalized Energy
- Sync & Settings

Temperature page must show:
- NASA source
- last synced
- coverage
- base temp
- annual HDD
- annual CDD
- monthly table
- daily table
- normalized energy metrics
- sync/settings controls
- retry geocoding
- sync missing days
- backfill from opening year
- force resync admin-only

Dashboard:
Add a small Weather Normalization card with:
- annual HDD
- annual CDD
- synced-through date
- link to Temperature page

Comparison:
Modify src/pages/property/Comparison.tsx.

Add:
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

Add state:
const [comparisonView, setComparisonView] = useState<'raw' | 'normalized'>('raw');

Wrap existing comparison content in:
<TabsContent value="raw">

Label:
Raw Comparison

Add:
<TabsContent value="normalized">

Label:
Normalized Comparison

Do not break existing raw comparison logic.

Extend comparison data loading:
otherPropertyData must include weatherMonthly.

For each selected property, load:
weather_monthly_indices

For current property, use useWeatherData(propertyId).

Add helpers:
- getWeatherMonthly(pid)
- getMonthlyWeather(pid, year, month)
- getAnnualWeather(pid, year)
- getWeatherNormalizedValue(pid, energyType, year, month/null, metric)

Normalized Comparison metrics:
Weather:
- HDD
- CDD
- Average temperature
- Weather coverage %

Weather-normalized energy:
- kWh/HDD
- kWh/CDD
- kWh/m²/HDD
- kWh/m²/CDD
- kWh/RN/HDD
- kWh/RN/CDD

Normalized Comparison UI:
- Reuse selected properties where possible
- Reuse year filters where possible
- Add metric selector
- Add energy type selector
- Annual HDD chart by property
- Annual CDD chart by property
- HDD vs CDD scatter by property
- Selected normalized metric by year
- Monthly normalized metric chart
- Detail table
- CSV export

Warnings:
- Missing coordinates
- Weather not synced
- Coverage below 95%
- Invalid HDD/CDD denominator
- Water not normalized by default
- Hot Water not normalized by default
- Electricity may contain non-weather loads

Add this note:
Weather-normalized comparison is best used to compare a property against itself over time. Cross-property comparisons can still be affected by building design, systems, occupancy, and operations.

Backup/restore:
Add weather tables to backup and restore:
- property_weather_settings
- weather_daily_observations
- weather_monthly_indices
- weather_normalization_models if added

Rules:
- Weather data is optional
- If weather rows exist, include them
- Restore weather rows with property
- Do not trigger standard recalculateProperty for monthly_usage properties
- Weather sync and weather restore must not delete or recalculate energy data

Run:
npm run test
npm run build

Work in small steps.
After repo inspection, produce a short implementation plan first.
Then implement.
Do not make unrelated refactors.
```

---

## 17. Final risk controls

### Highest-risk areas

| Area | Risk | Control |
|---|---|---|
| `monthly_outputs` | data loss if weather is mixed into energy rows | keep separate weather tables |
| `Comparison.tsx` | very large file, easy to break | wrap existing content first, then add normalized tab |
| geocoding | API key exposure | server-side Edge Function only |
| NASA sync | future dates / missing data | today minus 2 days, no future inserts |
| property creation | geocoding failure blocks operations | allow property creation but show coordinate warning |
| backup | missed weather rows | add weather tables explicitly |
| monthly usage | wrong recalculation wipes manual data | never call `recalculateProperty()` from weather sync |

### Must-pass tests

```text
npm run test
npm run build
```

Manual checks:

1. Create new property with address.
2. Confirm address is required.
3. Confirm geocoding stores latitude/longitude.
4. Open Temperature page.
5. Run NASA backfill.
6. Confirm daily weather rows.
7. Confirm monthly HDD/CDD rows.
8. Open Comparison.
9. Confirm Raw Comparison shows current page.
10. Switch to Normalized Comparison.
11. Compare HDD.
12. Compare CDD.
13. Compare kWh/HDD.
14. Confirm missing-weather warnings.
15. Backup property.
16. Restore property.
17. Confirm weather data restores.
18. Confirm energy data is untouched.

---

## 18. Final recommendation

Use this architecture:

```text
Address required
→ Server-side geocoding
→ Latitude/longitude stored on property
→ Daily NASA POWER sync
→ Raw daily weather table
→ Monthly HDD/CDD table
→ Property Temperature page
→ Comparison page with Raw Comparison and Normalized Comparison tabs
→ Backup/restore support
```

This is the safest approach for Z because it keeps weather data separate, keeps raw energy data untouched, supports daily updates, and makes normalized comparison clear without breaking the existing property comparison page.
