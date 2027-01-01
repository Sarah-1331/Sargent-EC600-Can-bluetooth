# EC635 BLE command test plan

**Repository:** `Sarah-1331/bluetooth`  
**Hardware under test:** Sargent EC635 / EC602  
**BLE device:** `SWIFT_BLE`  
**Source examined:** Swift Command 8.9.4 application resources, existing btsnoop capture, and physical LightBlue tests  
**Purpose:** A controlled list of command and status requests to validate against the installed system.

> **Evidence labels**
> - **PHYSICALLY CONFIRMED** — exact packet has already changed the real output as described.
> - **SOURCE-DERIVED CANDIDATE** — command ID/function is present in the older app source, but this exact test has not yet been physically verified.
> - **OBSERVED REQUEST** — seen in the app's BLE traffic; intended as a status/read request.
> - **DO NOT TEST YET** — incomplete meaning, missing parameter values, or configuration write with risk of changing settings.

## 1. BLE transport

Use the Nordic UART Service (NUS):

| Item | UUID | Use |
|---|---|---|
| Service | `6e400001-b5a3-f393-e0a9-e50e24dcca9e` | NUS |
| RX | `6e400002-b5a3-f393-e0a9-e50e24dcca9e` | Write raw binary/HEX |
| TX | `6e400003-b5a3-f393-e0a9-e50e24dcca9e` | Enable notifications and read responses |

All command examples below are 20-byte packets. Use **raw HEX**, not ASCII text.

## 2. Physical test rules

1. Connect to `SWIFT_BLE` and enable TX notifications before writing.
2. Record the physical state before sending.
3. Send a toggle candidate **once only**.
4. Observe the actual appliance/system and record the time.
5. Read the relevant status CAN ID to see whether the state field changed.
6. Do not send the same toggle again just because the notification is unclear. A repeated toggle can undo the first action.
7. Do not test a function if its vehicle-specific meaning is uncertain (especially tank-fill/heater controls).
8. Do not experiment with configuration writes (`0xAD` onwards) as if they were simple switches.

The generic notification `41 42 43 44 45 46 47 48 49 4A 4B 4C 4D 4E 4F 50 51 52 53 54` (ASCII A–T) has followed multiple writes. It is **not** a state-specific confirmation.

## 3. Command test list

### 3.1 Existing physically confirmed toggles

These are the known-good reference vectors. They are included here so all tests are in one place.

| Function | Command byte (offset 4) | Status |
|---|---:|---|
| Water pump | `03` | **PHYSICALLY CONFIRMED** |
| System power | `04` | **PHYSICALLY CONFIRMED** |
| Awning light | `06` | **PHYSICALLY CONFIRMED** |

**Water pump toggle**

```text
03000B0003296464040000010000000000000000
```

First send switched the pump ON; second send switched it OFF.

**System power toggle**

```text
03000B0004296464040400010000000000000000
```

First send switched system power ON; second send switched it OFF.

**Awning-light toggle**

```text
03000B0006296464040000010000000000000000
```

First send switched the awning light ON; second send switched it OFF.

### 3.2 Battery selection — command byte `02`

**Status: SOURCE-DERIVED CANDIDATE — NOT PHYSICALLY TESTED.**

The 8.9.4 source defines `ID11pressBatterySelect = 2`. Both the app's `LeisureSelector()` and `VehicleSelector()` functions use this same command ID. This strongly indicates a selector/toggle between vehicle and leisure battery selection, rather than two separate directional commands.

Candidate packet using the last observed live values (PSU serial `29`, dimmer levels `28` and `2D`, AC limit `04`, remaining fields from the observed command template):

```text
03000B000229282D040400010000000000000000
```

**One-send test procedure**
- First read CAN-ID `0x32` and record byte offset 5 (battery selection candidate).
- Record which battery the Swift Command app says is selected.
- Send the candidate once only.
- Check whether the selected-battery indication changes from leisure to vehicle or vice versa.
- Read CAN-ID `0x32` again and compare offset 5.
- Do not send it a second time until the first result is understood.

The packet's dynamic payload fields must match the current unit values. The example uses the values recorded in the existing investigation; it is not a universal constant for every EC635.

### 3.3 Tank-fill / tank-heater control — command byte `07`

**Status: SOURCE-DERIVED CANDIDATE — NOT PHYSICALLY TESTED; VEHICLE CONFIGURATION DEPENDENT.**

The source defines `ID11pressTankFill_HeaterOnOff = 7` and routes it through the common CAN-ID-11 switch writer. The function name indicates a tank-fill or tank-heater control depending on vehicle configuration. Do not test until the function fitted to this particular vehicle is positively identified.

Candidate packet using the same common payload pattern as the confirmed pump/awning examples:

```text
03000B0007296464040000010000000000000000
```

This is a **candidate only**. Do not transmit it merely to see what happens. First establish from the vehicle configuration/app page whether this control is tank fill or a tank heater, and confirm the current payload fields. If it is not a fitted/known function, leave it untested.

### 3.4 Heating boost — command byte `6C`

**Status: SOURCE-DERIVED FUNCTION; EXACT TEST PACKET NOT YET SAFE TO ISSUE.**

The source defines `ID11pressHeatingBoostOnOff = 108` decimal (`0x6C`). It uses the common switch-command writer, whose payload fields include:
- PSU serial
- Dimmer 1 level
- Dimmer 2 level
- AC limit
- BoostHeat
- BoostWater
- BoostTime

The final three fields are heating-boost parameters. They must reflect the live settings and the required heating/water boost mode. A generic packet copied from a lighting or pump command would not be a validly established heating-boost test.

**Test preparation required:** decode/read the current boost heat, boost water and boost time values from the app/status/configuration source, then construct the exact packet. Do not send a guessed `0x6C` packet.

### 3.5 Heater timer transfer — command byte `6A`

**Status: SOURCE-DERIVED FUNCTION; NOT A SIMPLE TOGGLE.**

The source defines `ID11pressSendHeaterTimes = 106` decimal (`0x6A`). This is a heater-timer operation. It should be treated as a data-transfer/write operation, not an ON/OFF switch. The timer payload and any required sequencing still need to be traced.

**Do not test by replacing a confirmed command's byte 4 with `6A`.** The correct timer data structure has not yet been documented.

### 3.6 Bulk status refresh — command byte `6B`

**Status: OBSERVED IN CAPTURE AND SOURCE-IDENTIFIED AS A STATUS-REFRESH REQUEST.**

The 8.9.4 source names this `ID11pressSendBulkData = 107` decimal (`0x6B`) and describes it as asking the unit to update the app with its status. The existing btsnoop capture contains many `0x6B` writes before groups of status reads.

Observed full packet from the capture:

```text
03000B006B296464040000010000000000000000
```

This is a status-refresh request, **not an appliance toggle**. It is useful to test whether it causes a fresh set of status notifications to arrive. It was already observed repeatedly in the app capture, so a manual test is optional. Do not infer that the generic A–T notification alone means the refresh succeeded; look for the subsequent CAN-ID status responses.

Other captured `0x6B` payload variants exist. Their differing payload fields have not all been explained; use the exact observed vector above rather than inventing variants.

## 4. Status/read requests to test

The app sends 20-byte requests beginning `02 00` followed by the CAN ID. These were observed in the btsnoop capture and are suitable candidates for deliberate status polling. They are read requests, not output-toggle commands.

| CAN ID | Raw HEX request | Source interpretation / reason to read |
|---:|---|---|
| `0x32` | `0200320000000000000000000000000000000000` | Main switch status: pump, battery selection, cabin/awning-related controls, tank-fill/heater, engine, mains and system power |
| `0x33` | `0200330000000000000000000000000000000000` | Dimmer states/levels, Bluetooth pairing and solar/heater-related flags |
| `0x34` | `0200340000000000000000000000000000000000` | Heating/hot-water operating status and related flags/errors |
| `0x35` | `0200350000000000000000000000000000000000` | Vehicle type, model year and PSU serial |
| `0x5A` | `02005A0000000000000000000000000000000000` | Warnings channel 1 |
| `0x5B` | `02005B0000000000000000000000000000000000` | Warnings channel 2 |
| `0x83` | `0200830000000000000000000000000000000000` | Water levels, temperatures, PSU serial and AC limit |
| `0x84` | `0200840000000000000000000000000000000000` | Battery voltages/current, solar/AC current, humidity and entry-light state |
| `0x85` | `0200850000000000000000000000000000000000` | Options/configuration group 1 |
| `0x86` | `0200860000000000000000000000000000000000` | Options/configuration group 2 |
| `0x87` | `0200870000000000000000000000000000000000` | Options/configuration group 3 |

The existing capture contains repeated request/response pairs for these IDs. In particular, requests for `0x32`, `0x33`, `0x34`, `0x35`, `0x5A`, `0x5B`, and `0x83`–`0x87` were seen. A manual read test should record the exact request, response and whether the response changes after a controlled physical action.

### 4.1 Useful status-field mappings already identified

Offsets are zero-based from the first byte of the 20-byte notification.

**CAN-ID `0x32` — main switch status**

The older app maps response byte offsets 4–11 in this order:

| Offset | App-level field |
|---:|---|
| 4 | Water pump |
| 5 | Selected battery |
| 6 | Cabin-light-related state |
| 7 | Awning-light-related state |
| 8 | Tank-fill / tank-heater state |
| 9 | Engine state |
| 10 | Mains state |
| 11 | System power |

Some individual fields still need isolated physical correlation on this installation. The pump and system-power functions themselves are physically confirmed; do not assume every status bit has been independently verified.

**CAN-ID `0x33` — dimmers and related flags**

| Offset | App-level field |
|---:|---|
| 4 | Dimmer 1 ON/OFF |
| 5 | Dimmer 2 ON/OFF |
| 6 | Dimmer 1 percentage |
| 7 | Dimmer 2 percentage |
| 8 | Bluetooth pairing state |
| 9 | Fill-progress / heating-boost flag field |
| 10 | Solar state |
| 11 | Solar ON flag |

The dimmer percentage mapping has been physically correlated: offset 6 value `28` represented 40%, and offset 7 value `2D` represented 45%.

**CAN-ID `0x83` — levels and temperatures**

| Offset(s) | App-level field |
|---:|---|
| 4 | Fresh-water level |
| 5 | Waste-water level |
| 6–7 | External temperature raw value |
| 8–9 | Internal temperature raw value |
| 10 | PSU serial |
| 11 | AC limit |

The exact temperature scaling/sign conversion should be checked against the source conversion routine before using these values in control logic.

**CAN-ID `0x84` — electrical measurements and entry light**

| Offset(s) | App-level field |
|---:|---|
| 4–5 | Vehicle/leisure battery voltage fields |
| 6–7 | Battery current and direction/sign |
| 8 | Solar current |
| 9 | AC current |
| 10 | Humidity |
| 11 | Entry-light state |

Voltage/current scaling and the ordering of the two voltage fields still need source-level confirmation before being used for calculations.

**CAN-ID `0x34`, `0x35`, `0x5A`, `0x5B`, `0x85`, `0x86`, `0x87`**

These are identified by source as heating/hot-water status, vehicle/PSU identity, warning groups and option/configuration groups. Their detailed byte-level meanings are not yet fully decoded. Capture them for comparison; do not write to them.

## 5. Request that should remain excluded

The btsnoop file contains this unusual request:

```text
0200F60100000000000000000000000000000000
```

It was seen only three times and no matching CAN-ID `0xF6` notification was identified. Its purpose is unknown.

**Status: DO NOT TEST YET.** Do not treat it as an ordinary CAN-ID read until its meaning and parameter byte are understood.

## 6. Configuration/data-write IDs — identified, not test vectors

The older source also contains writes for configuration/data structures:

| Write ID | Source-level purpose | Status |
|---:|---|---|
| `0xAD` | System options including heating/cooling/fridge/ATC options | Identified; payload not validated |
| `0xAE` | General options | Identified; payload not validated |
| `0xAF` | Options including tank/heating configuration | Identified; payload not validated |
| `0xB0` | Heating timer schedule | Identified; payload not validated |
| `0xB1` | Target room temperature | Identified; payload not validated |
| `0xB2` | Target hot-water temperature | Identified; payload not validated |
| `0xB4` | Further system options structure | Identified; payload not validated |

These are **not** ready-made test commands. They may alter persistent settings. Do not transmit guessed or partially reconstructed payloads.

## 7. Test priority

Recommended order, keeping one variable under test at a time:

| Priority | Test | Why |
|---:|---|---|
| 1 | Read `0x32`, `0x33`, `0x34`, `0x35` | Establish baseline state and decode the main status channels |
| 2 | Read `0x5A`, `0x5B`, `0x83`–`0x87` | Capture warnings, levels, electrical data and options |
| 3 | `0x6B` status refresh | Check whether the unit pushes a fresh status set |
| 4 | Battery selector `0x02` | Useful additional switch; source-derived candidate only |
| 5 | Tank-fill/heater `0x07` | Only after confirming which function the vehicle actually has |
| 6 | Heating boost `0x6C` | Only after decoding the three boost parameter fields |
| 7 | Heater timer `0x6A` | Only after tracing the timer data structure and write sequence |

## 8. Test record template

For each test, record:

- Date/time:
- App/device connected:
- Initial physical state:
- Initial status response(s):
- Exact 20-byte request/command:
- TX notification(s):
- Physical result:
- Status response after test:
- Final physical state:
- Repeated? (Do not repeat a toggle unless the first result is understood.)
- Conclusion: physically confirmed / source-derived but not confirmed / inconclusive.

## 9. Current evidence summary

| Function / protocol item | Evidence status |
|---|---|
| Pump toggle `0x03` | Physically confirmed |
| System power toggle `0x04` | Physically confirmed |
| Awning-light toggle `0x06` | Physically confirmed |
| Battery selector `0x02` | Source-derived candidate; exact test vector documented |
| Tank-fill/heater `0x07` | Source-derived candidate; vehicle-specific meaning must be confirmed first |
| Heating boost `0x6C` | Source-derived function; exact packet requires live boost parameters |
| Heater timer `0x6A` | Source-derived data-transfer function; timer structure required |
| Bulk status refresh `0x6B` | Seen in capture and identified in source |
| Status reads `0x32`–`0x35`, `0x5A`–`0x5B`, `0x83`–`0x87` | Observed in capture; responses present |
| Request `0xF6 01` | Unknown; excluded from testing |
| Configuration writes `0xAD`–`0xB2`, `0xB4` | Identified only; do not test with guessed payloads |

---
This document is a test plan, not a claim that every source-derived command has been validated on the user's EC602. Update each entry only after recording the physical result and matching status response.


## 10. Direct CAN transmission test vectors (ESP32)

The ESP32 interface transmits CAN frames directly. For the CAN-ID-11 action family, enter **Identifier `0B`**, **Standard 11-bit**, **DLC 8**, then the eight data bytes shown below. Do not enter the action byte as the CAN identifier.

### 10.1 Confirmed direct-CAN tests

| Function | Identifier | DLC | Data | Result |
|---|---:|---:|---|---|
| System power toggle | `0B` | 8 | `04 29 64 64 04 00 01 00` | Direct CAN physically tested; working |
| Awning-light toggle | `0B` | 8 | `06 29 64 64 04 00 00 01` | User reports working |
| Bluetooth pairing | `0B` | 8 | `64 29 64 64 04 00 00 01` | Direct CAN physically tested; pairing succeeded |

Each is an action/toggle. Send once, then verify the real system state. Do not use automatic retries.

### 10.2 Source-defined action bytes — direct-CAN candidates

The application source defines the action bytes below. The candidate payload uses the observed common installation values `29 64 64 04 00 00 01`. This is not proof that every action accepts identical parameters.

| Action byte | Function | Candidate DLC-8 data | Status |
|---:|---|---|---|
| `00` | Update levels/parameters | `00 29 64 64 04 00 00 01` | Source-derived; parameter update, not a simple toggle |
| `01` | Spare | — | No established function; do not test |
| `02` | Battery select | `02 29 64 64 04 00 00 01` | Source-derived candidate; not tested |
| `03` | Water-pump toggle | `03 29 64 64 04 00 00 01` | BLE physically confirmed; direct-CAN not confirmed |
| `04` | System power toggle | `04 29 64 64 04 00 01 00` | Direct-CAN physically confirmed |
| `05` | Cabin-lights toggle | `05 29 64 64 04 00 00 01` | Source-derived candidate; not tested |
| `06` | Awning-lights toggle | `06 29 64 64 04 00 00 01` | User reports working |
| `07` | Tank fill / tank heater | `07 29 64 64 04 00 00 01` | Configuration-dependent; do not test until function is identified |
| `08` | Entry-light toggle | `08 29 64 64 04 00 00 01` | Source-derived candidate; not tested |
| `09` | Dimmer 1 toggle | `09 29 64 64 04 00 00 01` | Source-derived candidate; not tested over direct CAN |
| `0A` | Dimmer 2 toggle | `0A 29 64 64 04 00 00 01` | Source-derived candidate; not tested over direct CAN |
| `0B` | Both dimmers toggle | `0B 29 64 64 04 00 00 01` | Source-derived candidate; not tested |
| `64` | Bluetooth pairing ON/OFF | `64 29 64 64 04 00 00 01` | Direct-CAN physically confirmed; pairing succeeded |
| `65` | Save settings | `65 29 64 64 04 00 00 01` | Service action; not tested |
| `66` | Reset settings | `66 29 64 64 04 00 00 01` | Potentially destructive; do not test casually |
| `67` | Calibrate ammeter | `67 29 64 64 04 00 00 01` | Calibration action; do not test without procedure |
| `68` | Bluetooth delete | `68 29 64 64 04 00 00 01` | Untested; may erase existing pairings. Do not send unless intentionally clearing pairings |
| `69` | Alde 3020 set time | — | Requires time data/sequence; no safe vector established |
| `6A` | Send heater times | — | Data-transfer action; timer structure not established |
| `6B` | Bulk status refresh | `6B 29 64 64 04 00 00 01` | Seen in BLE capture/source; direct-CAN effect not confirmed |
| `6C` | Heating boost toggle | — | Requires live boost parameters; do not guess |

For every row marked candidate, “candidate data” is an inferred direct-CAN payload formed from the common writer structure and the known installation parameter example. It must not be presented as physically validated. Some service and data-transfer commands need additional fields or sequencing and deliberately have no test vector.

### 10.3 Fridge direct-CAN candidate

The fridge Auto/Mid/frame-heater-Off BLE write was tested and confirmed by a subsequent fridge status read. The BLE packet was:

```text
0300B40001020000000000000000000000000000
```

The corresponding **inferred, not yet tested** direct-CAN frame is:

- Identifier: `B4`
- Format: Standard 11-bit
- DLC: `8`
- Data: `01 02 00 00 00 00 00 00`

Do not mark this direct-CAN variant confirmed until the ESP32 sends it and the CAN-ID `0x8C` status response confirms the expected change.

### 10.4 Additional source-defined read/write identifiers

| CAN ID | Purpose | Current status |
|---:|---|---|
| `32`–`35` | PSU/system status | Read channels observed |
| `5A`–`5B` | Warning status | Read channels source-defined/observed |
| `83`–`87` | Levels, measurements, options | Read channels source-defined/observed |
| `88`–`8A` | Heating timers and target temperatures | Source-defined read channels |
| `8C` | Fridge status | BLE read tested |
| `8E` | Dometic AC status | Source-defined; not the user's Truma iNet X |
| `AD`–`AF` | Options/configuration writes | Payloads not validated; do not guess |
| `B0`–`B2` | Heating schedule/target writes | Structured writes not validated |
| `B4` | Fridge settings write | BLE tested; direct-CAN candidate above |
| `B6` | Dometic AC settings write | Source-defined; not the user's Truma iNet X |
| `D8` | AL-KO ATC status | Source-defined status channel |

The 20-byte BLE read requests documented earlier in this plan are BLE transport messages, not direct 8-byte CAN transmissions. Do not paste a BLE read packet into the ESP32 CAN transmit form.


## 11. Dometic refrigerator — tested command and status record

The Dometic fridge is controlled by the Sargent EC635, not the Truma iNet X. Write CAN ID is `0xB4`; status CAN ID is `0x8C`.

### Write command

Tested BLE/NUS write:

```text
0300B40001020000000000000000000000000000
```

Corresponding CAN representation: Standard 11-bit ID `B4`, DLC 8, data `01 02 00 00 00 00 00 00`.

| Data byte | Value | Meaning |
|---:|---:|---|
| 0 | `01` | Auto mode |
| 1 | `02` | Fridge level/setting |
| 2 | `00` | Frame heater Off |
| 3–7 | `00` | Not decoded; zero in this test |

Application mode mapping: `00` Off, `01` Auto, `02` Gas, `03` 12 V, `04` 230 V. The appliance has Off plus four selectable levels; tested setting byte was `02`.

### Status request and responses

BLE/NUS request:

```text
02008C0000000000000000000000000000000000
```

Before:

```text
04008C000002000600FF1B004D4E4F5051525354
```

After:

```text
04008C000102000600FF1B0A4D4E4F5051525354
```

Corresponding eight-byte CAN status data for Standard 11-bit ID `8C`, DLC 8:

- Before: `00 02 00 06 00 FF 1B 00`
- After: `01 02 00 06 00 FF 1B 0A`

| Byte | Before | After | Interpretation |
|---:|---:|---:|---|
| 0 | `00` | `01` | Off → Auto |
| 1 | `02` | `02` | Level/setting unchanged |
| 2 | `00` | `00` | Frame heater Off |
| 3 | `06` | `06` | Temperature/status indication; observed as “too hot” |
| 4–6 | `00 FF 1B` | `00 FF 1B` | Not decoded |
| 7 | `00` | `0A` | Error/status value changed to `0A` (decimal 10); meaning unknown |

Trailing BLE response bytes `4D 4E 4F 50 51 52 53 54` were present in both responses; meaning unknown.

### Result and verification boundary

The user tested the BLE write and confirmed the fridge changed from Off to Auto. The subsequent `0x8C` response confirmed the mode byte changed from `00` to `01`. This verifies the BLE command/status exchange.

The corresponding eight-byte CAN payloads are documented for reference, but a separate ESP32 direct-CAN transmission of `0xB4` is not confirmed by the available test record. Do not label it direct-CAN tested until that test is performed. Keep status byte `0A` visible; its meaning is unknown.
