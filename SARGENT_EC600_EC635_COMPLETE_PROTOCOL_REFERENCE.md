# Sargent EC600 / EC635 — Complete Application Protocol Reference

**Repository:** `Sarah-1331/Sargent-EC600-Can-bluetooth`  
**Source analysed:** Swift Command 8.9.4 JavaScript under `decrypted_scripts/`  
**Purpose:** A consolidated reference to the Sargent control functions, CAN identifiers, application data fields and Bluetooth transport identified in the supplied application source.

> **Important scope note:** This document records what the application source defines. A function appearing in the app does not prove that every EC600/EC635 installation has the corresponding hardware, that the command works on every PSU firmware, or that a reconstructed packet is safe to transmit. Physical test results are kept separate from source-derived findings. See the existing `EC635_BLE_PROTOCOL_DOCUMENTATION.md` and `EC635_COMMAND_TEST_PLAN.md` for recorded packet captures and physical tests. This document does not replace those test records.

## 1. Evidence labels

Use these terms consistently:

- **Source-defined:** The decrypted application contains the identifier, field, mapping or command.
- **Observed in capture:** The packet or response was present in the repository's Bluetooth capture.
- **Physically verified:** A recorded test demonstrated the expected physical behaviour on the user's installation.
- **Candidate / unverified:** The application suggests the meaning, but the exact packet or physical effect has not been independently demonstrated.
- **Unknown:** The source or available evidence does not establish the meaning.

A source-defined value must not be promoted to physically verified without a corresponding test record.

## 2. Two different transports: BLE wrapper and CAN frame

The app's Bluetooth interface sends a **20-byte application message**. That message wraps a CAN operation; it is not itself an eight-byte CAN frame.

### 2.1 Bluetooth write wrapper

The common switch writer in `ble_test_andy.js` uses this 20-byte layout:

| Byte offset (zero-based) | Field | Interpretation |
|---:|---|---|
| 0 | Command type | `03` for write |
| 1 | Reserved | Dummy / zero |
| 2–3 | CAN identifier | CAN ID, low byte first |
| 4 | Action / first data byte | Function-specific toggle/action value |
| 5 | PSU serial | Unit-specific serial field |
| 6 | Dimmer 1 level | Current dimmer level |
| 7 | Dimmer 2 level | Current dimmer level |
| 8 | AC limiter | Current AC-limit value |
| 9 | Boost heat | Heating-boost parameter |
| 10 | Boost water | Hot-water boost parameter |
| 11 | Boost time | Boost duration parameter |
| 12–19 | Reserved | Zero-filled in the common writer |

The fields after the action byte are not universally interchangeable. Preserve the live values expected by the application, especially dimmer levels, AC limit and boost parameters. The PSU serial field is installation-specific.

### 2.2 Bluetooth read wrapper

The app's read requests use a 20-byte message beginning:

```text
02 00 [CAN_ID_LOW] [CAN_ID_HIGH] 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00
```

Example: read CAN ID `0x8C`:

```text
02008C0000000000000000000000000000000000
```

A BLE read wrapper must not be pasted into a direct CAN transmitter.

### 2.3 Direct CAN frame

For a standard 11-bit CAN frame, the identifier is separate from the eight data bytes. For example, the direct-CAN action family uses identifier `0x0B` with the action value as data byte 0.

The existing EC635 test plan contains the installation-specific direct-CAN vectors and their individual verification status. Do not derive a new direct-CAN vector merely by copying a BLE packet or changing one byte in an unrelated command.

## 3. CAN-ID-11 action / switch family

The app defines the following action values on CAN identifier `0x0B` (decimal 11).

| Action value (decimal) | Hex | Source-defined function | Notes |
|---:|---:|---|---|
| 0 | `00` | Update levels / AC limiter data | Parameter update; not a simple toggle |
| 2 | `02` | Battery selection | Source uses the same selector action for vehicle/leisure selection |
| 3 | `03` | Water pump | Toggle |
| 4 | `04` | System power | Toggle |
| 5 | `05` | Cabin lights | Toggle |
| 6 | `06` | Awning light | Toggle |
| 7 | `07` | Tank fill / tank heater | Meaning depends on vehicle configuration |
| 8 | `08` | Entry light | Toggle |
| 9 | `09` | Dimmer 1 | Toggle |
| 10 | `0A` | Dimmer 2 | Toggle |
| 11 | `0B` | Both dimmers | Toggle |
| 100 | `64` | Bluetooth pairing | Pairing/service action |
| 101 | `65` | Save settings | Service action |
| 102 | `66` | Reset settings | Potentially destructive |
| 103 | `67` | Ammeter calibration | Calibration action |
| 104 | `68` | Delete Bluetooth pairings | Destructive to stored pairings |
| 105 | `69` | Set Alde 3020 time | Requires time data / correct sequence |
| 106 | `6A` | Send heater times | Data transfer, not a toggle |
| 107 | `6B` | Bulk status refresh | Requests status refresh |
| 108 | `6C` | Heating boost | Requires boost parameters / preparation |

**Critical toggle warning:** A toggle is not an ON command or an OFF command. Sending it twice reverses the state. Do not use blind retries, repeated injects or automatic retry loops. Read the relevant status first, send once, then read status again.

### 3.1 Confirmed physical commands

The existing protocol record documents the following BLE/NUS 20-byte vectors as physically tested on the installation:

| Function | BLE raw HEX | Recorded result |
|---|---|---|
| Water pump toggle | `03000B0003296464040000010000000000000000` | Physically switched ON then OFF across two sends |
| Awning-light toggle | `03000B0006296464040000010000000000000000` | Physically switched ON then OFF across two sends |
| System power toggle | `03000B0004296464040400010000000000000000` | Physically switched ON then OFF across two sends |

These are installation-specific BLE test vectors. Do not assume the PSU serial, dimmer, AC-limit or other parameter bytes are universal.

The existing test plan also records direct-CAN tests for system power, awning light and Bluetooth pairing. Refer to that file for the exact CAN data and test conditions.

### 3.2 Actions not to guess

- `07` must not be tested until the vehicle configuration establishes whether it represents tank fill or tank heating.
- `6C` must not be sent with guessed boost values.
- `6A` and `69` require their time/schedule data and sequencing.
- `66`, `67` and `68` can reset settings, calibrate measurements or delete pairings. Treat them as service operations, not normal dashboard switches.
- `65` is a save operation, not a user-facing toggle.

## 4. Status and read CAN identifiers

The application reads the following CAN identifiers. Decimal values are included to make cross-referencing easier.

| Decimal | Hex | Source-level purpose |
|---:|---:|---|
| 50 | `32` | Main switch status |
| 51 | `33` | Dimmer, Bluetooth, solar and related status |
| 52 | `34` | Heating / hot-water status |
| 53 | `35` | Vehicle and PSU configuration / identity |
| 90 | `5A` | Warning information group 1 |
| 91 | `5B` | Warning information group 2 |
| 131 | `83` | Water levels, temperatures and related levels |
| 132 | `84` | Electrical measurements and related status |
| 133 | `85` | Options/configuration group |
| 134 | `86` | Options/configuration group |
| 135 | `87` | Options/configuration group |
| 136 | `88` | Heating on/off schedule |
| 137 | `89` | Room-temperature schedule |
| 138 | `8A` | Hot-water temperature schedule |
| 140 | `8C` | Fridge status/settings |
| 142 | `8E` | Dometic air-conditioning status/settings |
| 216 | `D8` | AL-KO ATC status |

The read-channel purpose is source-derived. Not every field in every response has been independently decoded or physically correlated.

### 4.1 Main status field maps

The following byte positions are the app's field ordering. Offsets are zero-based from the first byte of the 20-byte notification; where a 20-byte BLE notification contains the four-byte transport header, offset 4 is the first CAN data byte.

**CAN ID `0x32` — main switch status**

| Notification offset | App field / purpose |
|---:|---|
| 4 | Water pump state |
| 5 | Selected battery |
| 6 | Cabin-light-related state |
| 7 | Awning-light-related state |
| 8 | Tank-fill / tank-heater state |
| 9 | Engine state |
| 10 | Mains state |
| 11 | System power state |

Some fields are source mappings rather than independently confirmed bit semantics. The existing test plan describes the physical evidence and ambiguities for this status message.

**CAN ID `0x33` — dimmers and related flags**

| Notification offset | App field / purpose |
|---:|---|
| 4 | Dimmer 1 ON/OFF |
| 5 | Dimmer 2 ON/OFF |
| 6 | Dimmer 1 brightness percentage |
| 7 | Dimmer 2 brightness percentage |
| 8 | Bluetooth pairing state |
| 9 | Fill-progress / heating-boost-related field |
| 10 | Solar state |
| 11 | Solar ON flag |

The dimmer percentage fields are independently correlated in the existing physical test record. For example, the recorded values `28` and `2D` represent 40% and 45%.

**CAN ID `0x83` — levels and temperatures**

| Notification offset | App field / purpose |
|---:|---|
| 4 | Fresh-water level |
| 5 | Waste-water level |
| 6–7 | External temperature raw value |
| 8–9 | Internal temperature raw value |
| 10 | PSU serial |
| 11 | AC-limit value |

Temperature conversion and signed/scaled interpretation must follow the relevant source conversion routine. Do not treat the raw two-byte values as degrees Celsius without applying that conversion.

**CAN ID `0x84` — electrical measurements and entry-light-related state**

| Notification offset | App field / purpose |
|---:|---|
| 4–5 | Vehicle / leisure battery voltage fields |
| 6–7 | Battery current and direction/sign |
| 8 | Solar current |
| 9 | AC current |
| 10 | Humidity |
| 11 | Entry-light-related state |

Voltage/current scaling and ordering must be checked against the source conversion code before using the raw values for calculations. Entry-light byte observations are documented as candidates in the existing test record.

### 4.2 Other status channels

- `0x34`: heating and hot-water operating state, including related flags and errors.
- `0x35`: vehicle type, model year, PSU serial and equipment information.
- `0x5A` / `0x5B`: warning and alert information.
- `0x85`–`0x87`: options and configuration readbacks.
- `0x88`–`0x8A`: heating schedules and target temperatures.
- `0xD8`: AL-KO ATC data.

The source identifies these channels, but the complete bit/byte meanings are not all established. Treat unknown fields as raw diagnostic data until decoded.

## 5. Configuration and structured write identifiers

These identifiers carry structured settings rather than simple output toggles.

| Decimal | Hex | Source-level purpose |
|---:|---:|---|
| 173 | `AD` | Options/settings group 3 |
| 174 | `AE` | Options/settings group 1 |
| 175 | `AF` | Options/settings group 2 |
| 176 | `B0` | Heating on/off times |
| 177 | `B1` | Heating room-temperature schedule |
| 178 | `B2` | Heating water-temperature schedule |
| 180 | `B4` | Fridge settings |
| 182 | `B6` | Dometic air-conditioning settings |

**Do not write guessed payloads to these identifiers.** The fact that a CAN ID is known does not mean its payload layout, valid ranges, equipment dependencies or persistence behaviour are fully understood.

### 5.1 Options/settings 2 — CAN ID `0xAF`

The app groups these fields in this structure:

1. Key beep
2. Backlight time
3. Water alarms
4. Control-panel LED dim time
5. Motorhome tank heaters fitted
6. Trigger mode
7. Heating mode
8. Tank configuration

Heating mode values used by the application:

| Value | Meaning |
|---:|---|
| 0 | Manual |
| 1 | Timer |
| 2 | Remote |

The remaining fields are configuration-dependent. Do not infer safe write values from the field names alone.

### 5.2 Options/settings 3 — CAN ID `0xAD`

The app uses this group for equipment/system selections:

- Electric heating selection
- Gas heating selection
- Heating system type
- Cooling system type
- Fridge type
- ATC type
- Enroute configuration
- Mod1 configuration

These are equipment/configuration fields, not ordinary on/off controls.

### 5.3 Options/settings 1 — CAN ID `0xAE`

The source labels this group as not app-controlled in the relevant UI path. Fields include:

- Step automation and step run time
- Awning-light automation and time
- Solar destination
- Charging mode
- LED PWM
- Vehicle type

Although a write identifier exists, do not assume that writing these values through an external controller is supported or safe.

## 6. Lighting

The app's lighting controls map to CAN-ID-11 action values:

| Control | Action value |
|---|---:|
| Cabin lights | `05` |
| Awning light | `06` |
| Entry light | `08` |
| Dimmer 1 toggle | `09` |
| Dimmer 2 toggle | `0A` |
| Both dimmers | `0B` |

Dimmer brightness is carried separately in the common writer's dimmer-level fields (BLE wrapper offsets 6 and 7). A switch action should preserve the current levels; do not replace them with guessed defaults.

Status values are available through `0x32`, `0x33` and `0x84`. See the existing test document for the recorded physical correlation and candidate status-byte assignments.

## 7. Power, battery and solar

### 7.1 System power

- Action value: `04` on CAN ID `0x0B`.
- Operation: toggle, not directional ON/OFF.
- Physical BLE test: documented in `EC635_BLE_PROTOCOL_DOCUMENTATION.md`.

Because system power can affect multiple installed services, do not blindly retry or automate the toggle without a reliable current-state read.

### 7.2 Battery selection

- Action value: `02` on CAN ID `0x0B`.
- App functions select between vehicle and leisure battery.
- The source indicates a selector/toggle path; it is not two separate directional action bytes.
- Status candidate: CAN ID `0x32`, notification offset 5.

The precise direct-CAN or BLE test vector and physical effect must be treated according to the existing test plan. Do not transmit a candidate without recording the initial selected battery and reading the result.

### 7.3 AC current limiter

The common writer carries the AC-limit value in BLE wrapper byte offset 8. The app's power page uses action value `00` for updating levels/parameters. The app uses value `4` to represent the AC limiter off state.

This is a parameter update, not an ordinary switch toggle. Keep the current unit value and conversion logic; do not assume a universal current limit from the numeric field alone.

### 7.4 Solar

Solar destination and charging information are reported through status/configuration fields. The source derives a solar-active indication from solar current (the app treats current above 100 mA as active). Solar State / Solar On are status indications, not independent output commands in the source path described here.

## 8. Water system

- Water pump action: `03` on CAN ID `0x0B`.
- Tank fill / tank heater action: `07` on CAN ID `0x0B`, dependent on vehicle configuration.
- Fresh and waste tank levels: CAN ID `0x83`.

The `07` action must not be labelled simply “tank heater” or “tank fill” for every vehicle. The app changes the function according to the configured vehicle/tank equipment. Confirm the installed system before exposing it as a live switch.

## 9. Dometic fridge

The Sargent app's Dometic fridge interface is separate from the Truma iNet X heating/air-conditioning equipment.

- Settings write: CAN ID `0xB4`.
- Status/readback: CAN ID `0x8C`.

### 9.1 Fridge mode

| Value | App meaning |
|---:|---|
| 0 | Off |
| 1 | Auto |
| 2 | Gas |
| 3 | 12 V |
| 4 | 230 V |

### 9.2 Fridge power/temperature setting

The source's raw setting values are 0–4 and map to the app's five-level scale:

| Raw value | UI level | Meaning |
|---:|---:|---|
| 0 | 1 | Minimum cooling / least powerful |
| 1 | 2 | Low |
| 2 | 3 | Mid |
| 3 | 4 | High |
| 4 | 5 | Maximum cooling / most powerful |

The UI should describe levels as cooling power rather than implying that level 1 is colder than level 5. Level 5 is the coldest/most powerful setting.

### 9.3 Fridge temperature indication

| Raw value | App wording |
|---:|---|
| 0 | Too cold |
| 1 | COLD |
| 2 | Cold |
| 3 | Optimal |
| 4 | Warm |
| 5 | WARM |
| 6 | Too hot |

This is a status/value display, not a selectable target-temperature menu.

### 9.4 Other fridge fields

| Status field | Values / interpretation |
|---|---|
| Frame heater | 0 Off, 1 On (motorhome/equipment dependent) |
| Manual mode | 0 No, 1 Manual |
| Door bytes | Two bytes are exposed by the source; exact meaning/order not independently established |
| Error | 0 OK; values 1–53 are treated as error codes by the app |

The existing protocol document records a tested BLE write that changed the fridge mode from Off to Auto and a subsequent `0x8C` readback. It also records an error/status value `0x0A` whose meaning remains unknown. Do not suppress or reinterpret an unknown error code.

## 10. Air conditioning

### 10.1 Dometic air conditioning

- Settings write: CAN ID `0xB6`.
- Status/readback: CAN ID `0x8E`.

The Dometic UI exposes:

**Mode**
- Off
- Auto
- Dry
- Cool
- Fan
- iFeel
- Heat

**Lighting**
- Off
- On
- Dimmer

**Fan speed**
- Values 0–4.

**Target temperature**
- UI range 16–31 °C.
- The app encodes target temperature as actual temperature minus 16 in the relevant field.

**iFeel temperature**
- UI range 0–31.

These are source-level mappings for the Dometic air-conditioning page. They must not be applied to Truma equipment.

### 10.2 Truma air conditioning

The repository contains a separate `trumaACAirCon.js` implementation. It is a distinct application interface and must not be conflated with the Dometic `0xB6` settings channel.

The presence of this script does not establish that every Truma model supports every UI option or that a particular Truma unit is installed. Confirm model and fitted equipment before implementing controls.

## 11. Heating systems: Alde, Truma and Whale

The app has separate heating setup scripts:

- `heat_timer_setup_Alde.js`
- `heat_timer_setup_Truma.js`
- `heat_timer_setup_Whale.js`

Do not combine their equipment-specific options into one universal heater control.

### 11.1 Common heating mode

The application uses these mode values:

| Value | Meaning |
|---:|---|
| 0 | Manual |
| 1 | Timer |
| 2 | Remote |

### 11.2 Heating schedule identifiers

| CAN ID | Purpose |
|---:|---|
| `0xB0` | Heating on/off times |
| `0xB1` | Target room temperatures |
| `0xB2` | Target hot-water temperatures |

The corresponding read/status channels are `0x88`, `0x89` and `0x8A`.

The source represents schedule time in 15-minute increments using:

```text
encoded_time = hour * 4 + minute / 15
```

This encoding is only valid for quarter-hour schedule points. Validate hour/minute values and the actual schedule structure before writing.

### 11.3 Equipment-specific energy choices

The scripts have different energy-selection logic:

- **Alde:** gas/electric combinations.
- **Truma:** gas/electric combinations and Truma-specific boost preparation.
- **Whale:** gas/fan/electric combinations and Whale-specific fault explanations.

Do not reuse a value from one heater's energy selector for another heater.

### 11.4 Heating boost

Action value `0x6C` is identified as heating boost. The source does not treat it as a simple standalone toggle: the required boost heat, boost water and boost time fields must be prepared and written in the correct sequence.

The Truma path sets boost-related state, prepares the electric/boost selection and heating mode, writes the relevant options, and then invokes the boost action. The finish path clears the boost state and sends the corresponding command.

**Do not construct a boost packet by copying the pump or lighting payload.** The live boost parameters and the complete sequence must be known first.

### 11.5 Heater timer transfer and time setting

- `0x6A`: send heater times; a data-transfer action.
- `0x69`: set Alde 3020 time; requires time data/sequence.

Neither is an ordinary switch. The exact full transfer structures must be traced before implementing an external writer.

## 12. AL-KO ATC

CAN ID `0xD8` is identified as AL-KO ATC status. The source decodes status bits as follows:

| Bits | Meaning |
|---|---|
| 0–2 | Status LED |
| 3–4 | Histogram |
| 5–7 | Actuator status |

The reported voltage field is scaled by 10 for volts; for example, raw value 128 corresponds to 12.8 V.

This is a status channel in the analysed source. Do not present it as an ATC control command.

## 13. Warnings and fault information

- CAN ID `0x5A`: warning information group.
- CAN ID `0x5B`: further warning information.
- Heating scripts contain equipment-specific fault text and handling.

Keep fault decoding tied to the correct equipment type. A Whale fault description must not be applied to Alde or Truma. If a code is not mapped in the source or the fitted heater is unknown, display the raw code and label its meaning unknown rather than inventing a diagnosis.

## 14. Destructive and safety-sensitive operations

The following actions must not be exposed as casual dashboard switches:

| Action | Risk / reason |
|---|---|
| `0x66` Reset settings | May reset stored configuration |
| `0x67` Ammeter calibration | Can invalidate measurement calibration if performed incorrectly |
| `0x68` Delete Bluetooth pairings | Can remove existing paired devices |
| `0x65` Save settings | Persists settings; only use after validated configuration writes |
| `0x69` Set Alde time | Structured service/time operation |
| `0x6A` Send heater times | Structured schedule transfer |
| `0x6C` Heating boost | Requires correct live parameters and sequence |
| `0xAD`–`0xB6` writes | Structured configuration/appliance writes; incorrect values may alter equipment behaviour |

For any live control implementation:

1. Establish the installed equipment and configuration.
2. Read and record the current status.
3. Preserve all unrelated fields in a write payload.
4. Send a single command.
5. Read back status and observe the physical result.
6. Record exact bytes and outcome.
7. Never retry a toggle automatically.

## 15. Source files examined

The following project-specific JavaScript files were included in the source review. Third-party libraries, mapping assets, stylesheets and other vendor files are not protocol definitions.

### Core Bluetooth and data handling

- `decrypted_scripts/ble_test_andy.js`
- `decrypted_scripts/ble_data_update.js`
- `decrypted_scripts/data_load.js`
- `decrypted_scripts/index.js`
- `decrypted_scripts/input_validation.js`

### Controls and status pages

- `decrypted_scripts/lighting.js`
- `decrypted_scripts/power.js`
- `decrypted_scripts/water_page.js`
- `decrypted_scripts/RemoteLevels.js`
- `decrypted_scripts/Temperature.js`
- `decrypted_scripts/alerts.js`
- `decrypted_scripts/atc.js`
- `decrypted_scripts/battery_graph.js)

### Fridge and air conditioning

- `decrypted_scripts/dometicFridge.js`
- `decrypted_scripts/dometicAirCon.js`
- `decrypted_scripts/trumaACAirCon.js`

### Heating and schedules

- `decrypted_scripts/heat_timer_setup.js`
- `decrypted_scripts/heat_timer_setup_Alde.js`
- `decrypted_scripts/heat_timer_setup_Truma.js`
- `decrypted_scripts/heat_timer_setup_Whale.js`
- `decrypted_scripts/Timers.js`

### Other application pages and helpers

- `decrypted_scripts/GalleosMappingAPI.js`
- `decrypted_scripts/NewMappingAPI.js`
- `decrypted_scripts/RemoteApp/RemoteAppButtons.js`
- `decrypted_scripts/RemoteApp/RemoteAppControls.js`
- `decrypted_scripts/RemoteApp/RemoteAppTimers.js`
- `decrypted_scripts/RemoteApp/RemoteDataUpdate.js`
- `decrypted_scripts/accounts.js`
- `decrypted_scripts/about.js`
- `decrypted_scripts/dealer_info.js`
- `decrypted_scripts/manuals.js`
- `decrypted_scripts/mapping.js`
- `decrypted_scripts/page_switching.js`
- `decrypted_scripts/platformOverrides.js`

## 16. Existing protocol and test records

This repository already contains two detailed records that should remain the source of truth for recorded tests:

- [EC635 BLE Protocol Documentation](EC635_BLE_PROTOCOL_DOCUMENTATION.md) — BLE service, packet format, physically tested commands, status observations and fridge test record.
- [EC635 Command Test Plan](EC635_COMMAND_TEST_PLAN.md) — direct-CAN test vectors, candidate actions, status-read requests and test priorities.

When adding a new physical test, update the relevant test record with the exact device/configuration, command bytes, initial state, observed physical result and readback. Do not silently change an evidence label from candidate to confirmed.

---

**End of source-derived reference.** This document is an engineering aid, not a substitute for the Sargent wiring documentation, appliance manuals or controlled testing on the actual installation.
