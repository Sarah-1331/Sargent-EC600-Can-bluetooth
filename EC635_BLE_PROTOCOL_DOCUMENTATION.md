# Sargent EC635 BLE Protocol Documentation

**Status:** Active reverse-engineering record  
**Repository:** `Sarah-1331/bluetooth`  
**Document scope:** EC635 Bluetooth Low Energy interface and physically verified control commands.

---

## 1. Executive summary

The Sargent EC635 Bluetooth interface accepts raw binary commands over a Nordic UART Service (NUS) characteristic.

Three CAN-ID-11 toggle commands are now physically verified:

- Awning-light toggle: command value `06`.
- Water-pump toggle: command value `03`.
- System power toggle: command value `04`.

Each command was tested against the installed system. In both cases, the first transmission switched the relevant output ON and the second transmission switched it OFF.

These are physically verified results, not merely commands inferred from application code or packet captures.

## 2. Hardware and BLE identification

- Controller: Sargent EC635
- Associated system: Sargent EC602
- Advertised BLE device name: `SWIFT_BLE`
- BLE service used: Nordic UART Service (NUS)

### NUS UUIDs

| Item | UUID | Purpose |
|---|---|---|
| NUS service | `6e400001-b5a3-f393-e0a9-e50e24dcca9e` | UART service |
| RX characteristic | `6e400002-b5a3-f393-e0a9-e50e24dcca9e` | Write commands to controller |
| TX characteristic | `6e400003-b5a3-f393-e0a9-e50e24dcca9e` | Receive notifications from controller |

The RX characteristic supports Write and Write Without Response. The TX characteristic uses notifications; enable its Client Characteristic Configuration Descriptor (CCCD) to receive data.

## 3. Confirmed command: awning-light toggle

**Verification status: physically tested and working.**

### Raw HEX

No spaces, suitable for a raw-HEX BLE client:

```text
03000B0006296464040000010000000000000000
```

Spaced representation:

```text
03 00 0B 00 06 29 64 64 04 00 00 01 00 00 00 00 00 00 00 00
```

Length: **20 bytes**.

### Physical test record

The command was sent twice to the NUS RX characteristic:

| Transmission | Observed physical result |
|---|---|
| First send | Awning light switched ON |
| Second send | Awning light switched OFF |

**Conclusion:** This packet operates as a toggle. It is not an independent ON command or OFF command. Sending it again reverses the state, so software must track or read the current state before deciding whether to transmit it.

## 4. Confirmed command: water-pump toggle

**Verification status: physically tested and working.**

### Raw HEX

No spaces:

```text
03000B0003296464040000010000000000000000
```

Spaced representation:

```text
03 00 0B 00 03 29 64 64 04 00 00 01 00 00 00 00 00 00 00 00
```

Length: **20 bytes**.

### Physical test record

The user sent the exact candidate command twice to the NUS RX characteristic:

| Transmission | Observed physical result |
|---|---|
| First send | Water pump switched ON |
| Second send | Water pump switched OFF |

The user reported the same receive notification after both transmissions:

```text
41 42 43 44 45 46 47 48 49 4A 4B 4C 4D 4E 4F 50 51 52 53 54
```

The reported test times were 10:21:34.051 (ON) and 10:21:27.750 (OFF); the timestamps were supplied in reverse chronological order in the test report, so they are retained as reported rather than used to infer sequence timing.

**Conclusion:** The pump packet is a physically confirmed toggle. It is not a dedicated ON or OFF command. Sending it again reverses the state. Software must track or read the current pump state before deciding whether to transmit it.

The A–T notification is recorded as observed receive data only. It does not distinguish ON from OFF and is not established as a state-specific acknowledgement.

## 5. Confirmed command: system power toggle

**Verification status: physically tested and working.**

### Raw HEX

No spaces:

```text
03000B0004296464040400010000000000000000
```

Spaced representation:

```text
03 00 0B 00 04 29 64 64 04 04 00 01 00 00 00 00 00 00 00 00
```

Length: **20 bytes**.

### Physical test record

The user tested the command directly through the NUS RX characteristic:

| Time | Transmission | Observed physical result |
|---|---|---|
| 10:34:18.794 | System power toggle | System switched ON |
| 10:34:36.327 | Awning-light toggle (separate confirmed command) | Awning-light test |
| 10:35:03.007 | System power toggle | System switched OFF |

The controller returned the same generic notification after each write:

```text
41 42 43 44 45 46 47 48 49 4A 4B 4C 4D 4E 4F 50 51 52 53 54
```

**Conclusion:** The system power packet is a physically confirmed toggle. It is not a dedicated ON command or OFF command. Sending it again reverses the state. Software must establish the current system power state before deciding whether to transmit it; blind retries are unsafe.

The A–T notification is recorded as observed receive data only. It does not distinguish ON from OFF and is not established as a state-specific acknowledgement.

## 6. Received data observed during the awning-light test

The following 20-byte sequence was reported after the awning-light transmissions:

```text
4142434445464748494A4B4C4D4E4F5051525354
```

This is the byte sequence `0x41` through `0x54` (ASCII `A` through `T`).

A timestamp was supplied for the second observation: **08:12:43.053**. The first observation was also reported with the same byte sequence.

The available test notes do not establish that this sequence is a state-specific acknowledgement. It is therefore recorded as observed receive data, not as proof of the awning-light state. The physical ON/OFF switching is the confirmation of the command.

## 6. Packet interpretation and reverse-engineering evidence

Both confirmed commands begin with:

```text
03 00 0B 00
```

This is consistent with the application's CAN-ID-11 write path identified during reverse engineering.

The commands differ at byte offset 4:

| Function | Byte offset 4 | Full command |
|---|---:|---|
| Water pump toggle | `03` | `03000B0003296464040000010000000000000000` |
| Awning-light toggle | `06` | `03000B0006296464040000010000000000000000` |

Common payload fields:

| Byte offset (zero-based) | Value | Current interpretation |
|---:|---:|---|
| 0–3 | `03 00 0B 00` | CAN-ID-11 write header |
| 4 | `03` or `06` | Function-specific command value: pump or awning-light toggle |
| 5 | `29` | PSU serial value 41 (decimal), matching the observed unit's selected CAN-ID-11 route |
| 6 | `64` | Value 100 |
| 7 | `64` | Value 100 |
| 8 | `04` | Application data field |
| 9 | `00` | Application data field |
| 10 | `00` | Application data field |
| 11 | `01` | Application data field |
| 12–19 | `00` | Zero-filled trailing bytes |

The byte-level meanings beyond the identified header, function-specific command value, and serial-related field remain provisional unless independently confirmed. Do not assume every field's semantic meaning from this table alone.

### Application-code findings

Reverse engineering of the Swift Command application identified two awning-light command routes selected by PSU serial:

- The lower-serial route queues an internal selector `501` and command value `06`.
- The other route uses selector `502`.

The observed PSU serial is 41 (`0x29`), which selects the CAN-ID-11 route. The value `501` is an internal application queue/dispatcher selector; it is **not** transmitted as byte `F5`. The captured BLE write contains `06` at byte offset 4.

The system power command value `04` is now independently confirmed by the user's physical OFF-to-ON and ON-to-OFF test. The water-pump command value `03` is now independently confirmed by the user's physical ON/OFF test. The precise managed-code method-to-packet mapping should still be treated as a separate reverse-engineering task unless the method body is fully traced.

## 7. BLE service usage

For a manual test with a BLE utility such as LightBlue:

1. Connect to `SWIFT_BLE`.
2. Open the NUS service.
3. Enable notifications on the TX characteristic (`6e400003-b5a3-f393-e0a9-e50e24dcca9e`).
4. Write the selected raw HEX command to the RX characteristic (`6e400002-b5a3-f393-e0a9-e50e24dcca9e`).
5. Send the command only once for each desired toggle.

Use raw HEX/binary mode. Sending the characters as ordinary text would transmit ASCII characters rather than the 20 binary bytes.

## 8. Safety and implementation notes

- Both documented commands are **toggles**. Repeated or automatic retries can reverse the output again.
- Do not treat a successful BLE write as proof that the physical output changed.
- For an ESP32 implementation, subscribe to TX notifications and keep command transmission separate from receive parsing.
- Before implementing state-aware control, establish a reliable way to determine the current state of each output. Do not assume the observed A–T byte sequence is a state response.
- Preserve both exact tested packets as reference test vectors.
- Do not reuse one function's command byte for another function: pump is `03`; awning light is `06`.

## 9. Evidence classification

| Finding | Status |
|---|---|
| Device advertises as `SWIFT_BLE` | Observed |
| NUS service and RX/TX UUIDs | Identified |
| Awning-light 20-byte command | Captured and physically tested |
| First awning command switches light ON | Physically confirmed |
| Second awning command switches light OFF | Physically confirmed |
| Water-pump 20-byte command | Captured and physically tested |
| First pump command switches pump ON | Physically confirmed |
| Second pump command switches pump OFF | Physically confirmed |
| Both commands use CAN-ID-11 header | Captured |
| Packet uses CAN-ID-11 path for PSU serial 41 | Supported by application analysis and capture |
| System power 20-byte command | Captured and physically tested |\n| First system power command switches system ON | Physically confirmed |\n| Second system power command switches system OFF | Physically confirmed |\n| Meaning of every payload byte | Not fully established |
| A–T receive sequence is a state-specific acknowledgement | Not established |

---

## 10. Next investigation

Use the same evidence standard for each additional function: trace the application's command path, correlate it with existing BLE writes and notifications, then verify the exact candidate command against the physical output. Keep unverified candidates clearly marked and separate from confirmed commands.

**Confirmed control vectors:**

| Function | Operation | Raw HEX |
|---|---|---|
| Water pump | Toggle | `03000B0003296464040000010000000000000000` |
| Awning light | Toggle | `03000B0006296464040000010000000000000000` |\n| System power | Toggle | `03000B0004296464040400010000000000000000` |


## 11. Lighting page status decoding (30 December 2026)

The Lighting page on the user's Swift Command system contains exactly four controls:

1. Entry light (ON/OFF)
2. Awning light (ON/OFF)
3. Dimmer 1 (level and ON/OFF)
4. Dimmer 2 (level and ON/OFF)

No separate interior-lights control is present on this page.

### Dimmer levels — CAN-ID 0x33

**Level mapping: confirmed by changing one slider at a time.**

The controller returns a 20-byte response beginning with `04 00 33 00`. The two level bytes are:

| Zero-based byte offset | Meaning | Evidence |
|---:|---|---|
| 6 | Dimmer 1 percentage | Dimmer 1 was set to 40%; response contained `28` (hex 40 decimal). |
| 7 | Dimmer 2 percentage | Dimmer 2 was then set to 45% while Dimmer 1 remained at 40%; response contained `2D` (hex 45 decimal). |

Example response:

```text
04 00 33 00 00 00 28 2D 00 00 00 00 4D 4E 4F 50 51 52 53 54
```

This reports Dimmer 1 = 40% and Dimmer 2 = 45%.

### Dimmer ON/OFF fields — CAN-ID 0x33

During a separate test, the user toggled Dimmer 1 ON/OFF and then Dimmer 2 ON/OFF without changing either percentage.

Observed response examples:

```text
04 00 33 00 01 00 28 2D 00 00 00 00 4D 4E 4F 50 51 52 53 54
04 00 33 00 00 01 28 2D 00 00 00 00 4D 4E 4F 50 51 52 53 54
```

The observed changes correlate as follows:

| Zero-based byte offset | Candidate meaning | Evidence status |
|---:|---|---|
| 4 | Dimmer 1 ON/OFF | Correlated with the Dimmer 1 ON/OFF toggles in the test sequence. |
| 5 | Dimmer 2 ON/OFF | Correlated with the Dimmer 2 ON/OFF toggles in the test sequence. |

The percentage fields (offsets 6 and 7) remained `28` and `2D` while the dimmers were switched ON/OFF. Treat the ON/OFF byte assignments as strongly correlated observations pending a further isolated status read if required.

### Entry light — CAN-ID 0x84

During a test in which the user confirmed that only the entry light was toggled, notifications with CAN-ID `0x84` were observed:

```text
04 00 84 00 00 83 14 00 00 00 63 01 4D 4E 4F 50 51 52 53 54
04 00 84 00 01 83 10 00 00 00 63 00 4D 4E 4F 50 51 52 53 54
04 00 84 00 01 83 14 00 00 00 63 01 4D 4E 4F 50 51 52 53 54
04 00 84 00 00 82 0F 00 00 00 63 00 4D 4E 4F 50 51 52 53 54
```

Byte offset 4 changed between `00` and `01` during the isolated entry-light toggling sequence. This is the current candidate entry-light ON/OFF field. Other fields in these responses also changed and have not been assigned meanings.

**Status: candidate identified from an isolated physical test; byte meaning not yet independently confirmed.**

### Awning light — CAN-ID 0x32 candidate

During the system-off/system-on comparison and subsequent awning-light toggling, CAN-ID `0x32` responses were observed.

System-off example:

```text
04 00 32 00 00 00 00 00 00 00 00 00 4D 4E 4F 50 51 52 53 54
```

System-on example:

```text
04 00 32 00 00 00 01 00 00 00 00 01 4D 4E 4F 50 51 52 53 54
```

During the awning test, the response was repeatedly seen with offset 7 changing between `00` and `01`, while the system remained on. This makes CAN-ID `0x32`, byte offset 7 the current awning-light status candidate. Byte offset 6 and offset 11 also differed between the system-off and system-on observations, so they must not be mistaken for the awning state.

**Status: candidate identified from the toggle sequence; further isolated confirmation is still desirable.**

### Current lighting-page map

| Lighting control | CAN-ID | Byte offset | Current interpretation | Status |
|---|---:|---:|---|---|
| Entry light ON/OFF | `0x84` | 4 | `00` / `01` | Candidate from isolated toggle test |
| Awning light ON/OFF | `0x32` | 7 | `00` / `01` | Candidate from toggle test |
| Dimmer 1 ON/OFF | `0x33` | 4 | `00` / `01` | Correlated with isolated dimmer sequence |
| Dimmer 2 ON/OFF | `0x33` | 5 | `00` / `01` | Correlated with isolated dimmer sequence |
| Dimmer 1 level | `0x33` | 6 | 0–100 percentage (observed 40) | Confirmed |
| Dimmer 2 level | `0x33` | 7 | 0–100 percentage (observed 45) | Confirmed |

All byte offsets in this section are zero-based, counting the first byte of the 20-byte notification as offset 0.

### Evidence and cautions

- The dimmer percentage mapping is directly confirmed by the two independently selected slider values.
- The ON/OFF fields are based on observed response changes during the user's isolated control tests; retain their candidate/correlation status rather than treating them as fully decoded protocol semantics.
- CAN-ID `0x32` also changed between system-off and system-on conditions. Do not use its byte 6 or byte 11 as awning state without separating system power.
- The generic ASCII `A`–`T` notification continues to appear between status responses. It is not a useful state-specific acknowledgement.
- Do not transmit toggle commands merely to read state. The read/status responses are the evidence source; all previously documented output commands remain toggles.

## 12. Fridge control and status — source-derived and tested (30 December 2026)

The decrypted Swift Command 8.9.4 JavaScript identifies the fridge status channel as CAN-ID `0x8C` (decimal 140) and the fridge settings write channel as CAN-ID `0xB4` (decimal 180).

The user has confirmed that the fridge is controlled by the Sargent system. This section therefore documents the Sargent fridge interface; it does not apply the Sargent Dometic air-conditioning or heating channels to the user's separate Truma iNet X equipment.

### Read current fridge status

**Source-derived and successfully tested through LightBlue.**

Raw HEX request:

```text
02008C0000000000000000000000000000000000
```

The request is a 20-byte read request for CAN-ID `0x8C`. The observed response begins `04 00 8C 00`.

### Fridge status response fields

The source function `read_options4_from_PSU()` assigns the eight data bytes as follows (zero-based offsets in the CAN payload, corresponding to full notification byte offsets 4–11):

| Full notification offset | Source variable | Meaning / values |
|---:|---|---|
| 4 | `fridgeMode` | 0 Off, 1 Auto, 2 Gas, 3 12V, 4 230V |
| 5 | `fridgeSetting` | 0–4; setting scale from minimum to maximum, with 2 = Mid |
| 6 | `fridgeFHeater` | 0 Off, 1 On (motorhome only) |
| 7 | `fridgeTemp` | 0 Too cold, 1 Cold (--), 2 Cold (-), 3 Optimal, 4 Warm (+), 5 Warm (++), 6 Too hot |
| 8 | `fridgeManual` | 0 No, 1 Manual mode |
| 9 | `fridgeDoorLB` | Low byte of 16-bit door counter/value |
| 10 | `fridgeDoorHB` | High byte of 16-bit door counter/value |
| 11 | `fridgeError` | 0 OK; 1–53 error codes |

The source stores the two door bytes separately; their exact interpretation and byte order have not yet been independently established.

### Observed fridge status before and after ON command

Before the test, the read response was:

```text
04008C000002000600FF1B004D4E4F5051525354
```

After the ON command, the read response was:

```text
04008C000102000600FF1B0A4D4E4F5051525354
```

The mode field changed from `00` (Off) to `01` (Auto). The setting remained `02` (Mid), frame heater remained off, and temperature indication remained `06` (Too hot). The error field changed from `00` to `0A` (decimal 10). The meaning of error 10 is not yet established; do not assume it is harmless or that the ON command caused it. It needs separate investigation.

### Fridge settings write format

**Derived directly from `write_options4_from_PSU()` in `decrypted_scripts/ble_data_update.js`.**

The source constructs the 20-byte message as:

| Full message byte | Value |
|---:|---|
| 0 | `03` — write command |
| 1 | `00` |
| 2–3 | `B4 00` — CAN-ID 0xB4, little-endian |
| 4 | `fridgeMode` |
| 5 | `fridgeSetting` |
| 6 | `fridgeFHeater` |
| 7–19 | `00` — zero-filled |

Template:

```text
03 00 B4 00 [MODE] [SETTING] [FRAME_HEATER] 00 00 00 00 00 00 00 00 00 00 00 00
```

This format is source-derived. The individual settings fields are populated from the application's current fridge variables before it sends the write.

### Fridge ON command — physically tested

The following command was sent through LightBlue on 30 December 2026 at approximately 15:00:

```text
0300B40001020000000000000000000000000000
```

Field values:
- Mode `01` = Auto
- Setting `02` = Mid (unchanged from the previously read value)
- Frame heater `00` = Off

The controller returned the generic A–T notification:

```text
4142434445464748494A4B4C4D4E4F5051525354
```

That notification alone is not proof of the fridge state. A subsequent explicit read of CAN-ID `0x8C` returned:

```text
04008C000102000600FF1B0A4D4E4F5051525354
```

The response's mode byte was `01`, confirming that the Sargent controller's reported fridge mode changed from Off to Auto. This verifies the command write and the resulting reported mode. It does not independently prove compressor ignition/cooling operation.

### Fridge command evidence table

| Operation | Raw HEX | Evidence status |
|---|---|---|
| Read fridge status (CAN-ID 0x8C) | `02008C0000000000000000000000000000000000` | Source-derived and successfully tested; matching response received |
| Set fridge to Auto, retain setting 2/Mid and frame heater Off (CAN-ID 0xB4) | `0300B40001020000000000000000000000000000` | Sent successfully; subsequent status read reported mode 1 (Auto) |
| General fridge write template (CAN-ID 0xB4) | `0300B400[MODE][SETTING][FRAME_HEATER]000000000000000000000000` | Source-derived; other combinations not yet physically tested |

**Safety:** Do not use the generic A–T notification as confirmation of fridge state. Read CAN-ID `0x8C` after a write and inspect the returned mode/settings. Only send a write when the intended mode, setting and frame-heater values are known. Error code 10 observed after the test remains unexplained.

## 13. Decrypted Swift Command script command catalogue

**Source scope:** decrypted Swift Command 8.9.4 JavaScript, principally:
- `decrypted_scripts/ble_test_andy.js`
- `decrypted_scripts/ble_data_update.js`
- `decrypted_scripts/water_page.js`
- `decrypted_scripts/power.js`
- `decrypted_scripts/dometicFridge.js`
- `decrypted_scripts/dometicAirCon.js`
- `decrypted_scripts/RemoteApp/RemoteAppControls.js`
- `decrypted_scripts/RemoteApp/RemoteAppButtons.js`
- `decrypted_scripts/RemoteApp/RemoteDataUpdate.js`
- `decrypted_scripts/RemoteApp/RemoteAppTimers.js`

This is a catalogue of command identifiers and packet structures present in the source. **Source-derived does not mean physically tested.** Only the three toggle vectors in sections 3–5 and the fridge Auto write in section 12 have the physical verification recorded in this document. All other entries below remain source-derived until tested against the actual EC635 installation.

### 13.1 BLE message envelope

The JavaScript defines 20-byte messages and these message-type values:

| Byte 0 | Source constant | Purpose |
|---:|---|---|
| `02` | `BT_CMD_GET` | Request/read a CAN data item |
| `03` | `BT_CMD_RET` | Write/update a CAN data item or issue a CAN-ID-11 switch action |
| `04` | `BT_CMD_RESPONSE` | Response from the controller |

Normal CAN read request construction:

```text
02 00 [CAN_ID_LOW] [CAN_ID_HIGH] 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00
```

For the CAN IDs listed below (all less than 256), the low byte is the listed ID and the high byte is `00`. Thus a normal read of CAN-ID `0x8C` is `02008C0000000000000000000000000000000000`.

The special heating-table read function uses byte 1 and byte 4 as additional selectors:

```text
02 [SELECTOR] [CAN_ID_LOW] [CAN_ID_HIGH] [DAY] 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00
```

The source comments define selector 1 as the heating-table request mode; the day field selects the requested day (0–7 in the calling code). This is a different request layout from the normal CAN read.

### 13.2 CAN-ID-11 switch/action commands

The source defines CAN-ID 11 as `commands_or_data_to_PSU`. Its 20-byte write structure is:

```text
03 00 0B 00 [ACTION] [PSU_SERIAL] [DIMMER1_LEVEL] [DIMMER2_LEVEL] [AC_LIMIT] [BOOST_HEAT] [BOOST_WATER] [BOOST_TIME] 00 00 00 00 00 00 00 00
```

The source's action constants are:

| Action byte (decimal) | Hex | Source name / function |
|---:|---:|---|
| 0 | `00` | Update levels/parameters (`ID11PressLevels`) |
| 1 | `01` | Spare (`ID11pressSpare`) |
| 2 | `02` | Battery select |
| 3 | `03` | Water pump ON/OFF toggle |
| 4 | `04` | System power ON/OFF toggle |
| 5 | `05` | Cabin lights ON/OFF toggle |
| 6 | `06` | Awning lights ON/OFF toggle |
| 7 | `07` | Tank fill / tank heater ON/OFF toggle |
| 8 | `08` | Entry light ON/OFF toggle |
| 9 | `09` | Dimmer 1 ON/OFF toggle |
| 10 | `0A` | Dimmer 2 ON/OFF toggle |
| 11 | `0B` | Both dimmers ON/OFF toggle |
| 100 | `64` | Bluetooth pairing ON/OFF |
| 101 | `65` | Save settings |
| 102 | `66` | Reset settings |
| 103 | `67` | Calibrate ammeter |
| 104 | `68` | Bluetooth delete |
| 105 | `69` | Alde 3020 set time |
| 106 | `6A` | Send heater times |
| 107 | `6B` | Send bulk data / request bulk update |
| 108 | `6C` | Heating boost ON/OFF |

These names and numeric values are directly declared in `ble_test_andy.js`. The app's page scripts call several of these actions, including pump, power, tank fill/heater, lighting, dimmers, bulk refresh and heating boost. **The table is not a claim that every action is supported by, or safe to operate on, this particular vehicle.** Only action bytes `03`, `04` and `06` have the physical toggle verification recorded above. Action `00` is a parameter update, not an ON/OFF toggle.

### 13.3 Status/read CAN IDs declared by the source

The source declares the following read-only status/data channels:

| Decimal ID | Hex ID | Source identifier / purpose |
|---:|---:|---|
| 50 | `0x32` | PSU status 1 |
| 51 | `0x33` | PSU status 2 |
| 52 | `0x34` | PSU status 3 |
| 53 | `0x35` | PSU status 4 |
| 90 | `0x5A` | Warnings 1 |
| 91 | `0x5B` | Warnings 2 |
| 131 | `0x83` | Levels 2 |
| 132 | `0x84` | Levels 3 |
| 216 | `0xD8` | AL-KO ATC status |
| 134 | `0x86` | Current options/settings 1 (source labels read-only / not app controlled) |
| 135 | `0x87` | Current options/settings 2 |
| 133 | `0x85` | Current options/settings 3 |
| 140 | `0x8C` | Current options/settings 4 — fridge |
| 142 | `0x8E` | Dometic air-conditioning status |
| 136 | `0x88` | Current heating on-times |
| 137 | `0x89` | Current heating target room temperature |
| 138 | `0x8A` | Current heating target water temperature |

The script also defines corresponding settings-write IDs:

| Decimal ID | Hex ID | Source name | Payload fields populated by source |
|---:|---:|---|---|
| 174 | `0xAE` | Change options/settings 1 | step automation, step time, awning-light automation, awning time, solar destination, charging mode, LED PWM, vehicle type |
| 175 | `0xAF` | Change options/settings 2 | key beep, backlight time, water alarm, LED dim time, tank heaters fitted, trigger mode, heating mode, tank configuration |
| 173 | `0xAD` | Change options/settings 3 | electric, gas, heat type, cool type, fridge type, ATC type, en-route option, Mod1 |
| 180 | `0xB4` | Change options/settings 4 | fridge mode, fridge setting, fridge frame-heater flag |
| 182 | `0xB6` | Change Dometic air-conditioning settings | AC mode, AC lighting, reserved byte, fan speed, target temperature, iFeel temperature, reserved bytes |

For these settings writes, the common envelope is `03 00 [ID_LOW] [ID_HIGH]`, followed by the listed fields in the order shown, then zero padding to 20 bytes. The exact fridge write is separately recorded and tested in section 12. The other settings writes are source-derived, not physically tested here.

### 13.4 Heating data read/write channels

The source declares these heating data pairs:

| Read ID | Read hex | Write ID | Write hex | Purpose |
|---:|---:|---:|---:|---|
| 136 | `0x88` | 176 | `0xB0` | Heating on-times / timer schedule |
| 137 | `0x89` | 177 | `0xB1` | Heating target room-temperature schedule |
| 138 | `0x8A` | 178 | `0xB2` | Heating target water-temperature schedule |

Heating reads use the special request layout described in section 13.1, carrying the selector and day value. The source's heating write routine sends a sequence of up to three prepared 20-byte buffers (`temporarySendBuffer1`, `temporarySendBuffer2`, `temporarySendBuffer3`) and waits for acknowledgements between transmissions. The full dynamic schedule-buffer construction is not established by the generic write routine alone, so this document does not invent a universal byte template for those three schedule writes.

The RemoteApp source also contains two hard-coded special writes described in comments as being used to turn off the legacy Truma heater function:
- CAN-ID `0xB1` with payload bytes 4–11: `00 04 04 04 04 00 00 00`.
- CAN-ID `0xB2` with payload bytes 4–11: `00 00 00 00 00 00 00 00`.

These are source-code special cases for the legacy Swift Command heating integration. They are **not** commands for the user's separate Truma iNet X installation and must not be repurposed as iNet X commands.

### 13.5 Settings field definitions recovered from source

**Options/settings 1 — CAN-ID 0x86 read, CAN-ID 0xAE write**

| Field order / byte 4–11 | Source variable | Meaning |
|---:|---|---|
| 4 | `stepAuto` | Step automation: 0 none, 1 lock, 2 unlock, 3 both |
| 5 | `stepTime` | Step run time; source comment gives range 0–50 |
| 6 | `awnLightAutomation` | Awning-light automation: 0 none, 1 lock, 2 unlock, 3 both |
| 7 | `awnTime` | Awning-light time setting |
| 8 | `solarTo` | Solar destination: 0 leisure, 1 vehicle, 2 smart |
| 9 | `charging` | Charging mode: 0 normal, 1 smart |
| 10 | `ledPwm` | LED PWM: 0 low, 1 normal, 2 high |
| 11 | `vehicleType` | 0 caravan, 1 motorhome, 2 unknown/no data |

The original source comments mark settings 1 as not app-controlled/read-only in the standard app, although the RemoteApp code includes a write builder.

**Options/settings 2 — CAN-ID 0x87 read, CAN-ID 0xAF write**

| Field order / byte 4–11 | Source variable | Meaning |
|---:|---|---|
| 4 | `keyBeep` | 0 off, 1 on |
| 5 | `backLightTime` | Backlight time setting |
| 6 | `WAlarm` | Water-level alarm: 0 off, 1 on |
| 7 | `LEDDim` | Control-panel LED dim-out time |
| 8 | `THeaters` | Motorhome tank heaters fitted: 0 no, 1 yes |
| 9 | `trigMode` | Trigger mode: 0 alarm, 1 engine |
| 10 | `heatingMode` | 0 manual, 1 timer, 2 remote |
| 11 | `tanks` | 0 none, 1 fresh, 2 waste, 3 both |

**Options/settings 3 — CAN-ID 0x85 read, CAN-ID 0xAD write**

| Field order / byte 4–11 | Source variable | Meaning |
|---:|---|---|
| 4 | `Electric` | Electric heating power: 0 off, 1 1 kW, 2 2 kW, 3 3 kW |
| 5 | `Gas` | Gas: 0 off, 1 on/use gas |
| 6 | `Heat` | Heat type: 0 none, 1 Alde, 2 Truma 1 |
| 7 | `Cool` | Cooling type: 0 none, 1 Truma 2, 2 Truma 3 |
| 8 | `Fridge` | Fridge type: 0 none, 1 Dometic, 2 Thetford |
| 9 | `ATC` | ATC type: 0 none, 1 AL-KO 1, 2 AL-KO 2 |
| 10 | `Enroute` | En-route option |
| 11 | `Mod1` | Mod1 option |

These are generic equipment/configuration fields supported by the app. They do not prove that the corresponding equipment is installed in this vehicle.

**Options/settings 4 — fridge:** see section 12 for the complete field map, read request and physically tested Auto command.

**Dometic air-conditioning settings — CAN-ID 0x8E read, CAN-ID 0xB6 write**

| Field order / byte | Source variable | Meaning |
|---:|---|---|
| 4 | `dometicACMode` | AC operating mode |
| 5 | `dometicACLighting` | AC lighting |
| 6 | reserved | Zero |
| 7 | `dometicACFanspeed` | Fan speed |
| 8 | `dometicACTargetTemp` | Target temperature |
| 9 | `dometicACiFeelTemp` | iFeel temperature |
| 10–11 | reserved | Zero |

The user's air-conditioning equipment is connected to Truma iNet X, not the Sargent system. This Dometic command family is documented because it exists in the decrypted app source, **not** because it is applicable to or tested on the user's air-conditioning installation.

### 13.6 Other source-defined BLE procedures

- **Bulk refresh:** action byte `0x6B` on CAN-ID 11 is used by the app to request/update bulk PSU data. The source uses this when loading pages and refreshing status. It is not the same as an ordinary `BT_CMD_GET` request for one CAN ID.
- **Power page parameter update:** action byte `0x00` sends current dimmer levels, AC limit and heating-boost parameters in the CAN-ID-11 payload. The power page uses it for AC limit changes; the source also uses it as a parameter-update stage in heating boost.
- **Heating boost:** action byte `0x6C` is the heating-boost switch action. The app sequences parameter updates and status refreshes around it.
- **Lighting and water page actions:** the source calls CAN-ID-11 action values for cabin lights, awning lights, tank fill/heaters, entry light, dimmer 1, dimmer 2 and both dimmers. Their presence in source is documented above; do not infer a physical result until tested.
- **Battery selection:** action byte `0x02` is labelled battery select in the source. The source does not, by that name alone, define which value selects which battery; do not guess its payload.
- **Service/settings actions:** action bytes `0x64`–`0x69` cover Bluetooth pairing, save, reset, ammeter calibration, Bluetooth delete and Alde 3020 time. These are listed for completeness only. They are not routine control commands and should not be tested casually.
- **Heater-times action:** action byte `0x6A` is labelled send heater times. It is distinct from the CAN-ID `0xB0` schedule-data write sequence.
- **Acknowledgement and confirmation:** the app uses a generic A–T notification and internal confirmation sequencing. The A–T data does not identify which output changed; read the corresponding status channel where available.

### 13.7 Test and applicability classification

| Command family | Source status | Physical status in this project | Applicability note |
|---|---|---|---|
| CAN-ID-11 pump (`03`) | Source-defined | Physically verified ON/OFF toggle | Installed pump |
| CAN-ID-11 system power (`04`) | Source-defined | Physically verified ON/OFF toggle | System power |
| CAN-ID-11 awning light (`06`) | Source-defined | Physically verified ON/OFF toggle | Installed lighting |
| CAN-ID-11 other actions (`00`–`0B`, `64`–`6C`) | Source-defined | Not all physically tested | Test individually; several are service/configuration actions |
| Fridge status/write (`0x8C`/`0xB4`) | Source-defined | Read tested; Auto write confirmed by subsequent status read | User confirms fridge is Sargent-controlled |
| Settings 1–3 (`0x86`/`AE`, `0x87`/`AF`, `0x85`/`AD`) | Source-defined | Not physically tested as writes | Generic system configuration |
| Dometic AC (`0x8E`/`0xB6`) | Source-defined | Not physically tested | Not the user's iNet X air-conditioning |
| Heating schedules (`0x88`–`0x8A`/`0xB0`–`0xB2`) | Source-defined | Not physically tested | Legacy Swift Command heating support; not the user's iNet X heater |
| Warnings, levels, PSU status and ATC reads | Source-defined | Some IDs observed in earlier BLE captures; not every field decoded | Read/status channels, not output commands |

**Important implementation rule:** do not send every source-defined action as an experiment. Several actions can alter configuration, erase pairings, reset settings, calibrate hardware or control equipment that may not be fitted. Treat this catalogue as a reverse-engineering reference. Promote a command to “physically verified” only after a controlled test records the exact transmitted 20-byte value, returned data and observed physical result.


## 14. CAN-bus command catalogue and direct-CAN test vectors (31 December 2026)

This section translates the source-defined BLE/CAN commands into the 8-byte CAN payload format used by the ESP32 CAN sniffer/transmitter. The BLE transport header `03 00 0B 00` is **not** included in a direct CAN transmission.

### 14.1 Direct CAN format

For the CAN-ID-11 switch family:

| ESP32 field | Value |
|---|---|
| Identifier | `0B` |
| Identifier format | Standard 11-bit |
| DLC | `8` |
| Data | Eight bytes shown in the tables below |

The common source-derived payload is:

```text
[ACTION] [PSU_SERIAL] [DIM1] [DIM2] [AC_LIMIT] [BOOST_HEAT] [BOOST_WATER] [BOOST_TIME]
```

The common example values used in the observed pump/awning/pairing packets are `29 64 64 04 00 00 01`. These are the values observed for this installation; fields other than the action byte are not universal constants and must be checked against live unit values before re-use.

### 14.2 Direct-CAN commands tested on the installed system

| Function | CAN data (DLC 8) | Verification |
|---|---|---|
| System power toggle | `04 29 64 64 04 00 01 00` | **Direct CAN physically tested; working** |
| Awning-light toggle | `06 29 64 64 04 00 00 01` | **User reports working** |
| Bluetooth pairing ON/OFF | `64 29 64 64 04 00 00 01` | **Direct CAN physically tested; pairing succeeded** |

All three use CAN identifier `0B`, Standard 11-bit, DLC 8. These are toggles/actions, not idempotent ON commands. Do not retransmit blindly.

The system-power direct-CAN vector above is the exact successful ESP32 test vector. It differs in the trailing parameter bytes from the 20-byte BLE packet documented in section 5. Preserve both records; do not substitute one representation for the other.

### 14.3 Source-defined CAN-ID-11 action catalogue

The decrypted application defines the following action values for CAN-ID `0x0B`. For actions where a common payload example is meaningful, the table gives the candidate direct-CAN data using the observed installation values. **Only the entries explicitly marked tested have been verified by direct CAN transmission.**

| Action | Source label / function | Candidate direct-CAN data (DLC 8) | Evidence / caution |
|---:|---|---|---|
| `00` | Update levels/parameters | `00 29 64 64 04 00 00 01` | Source-defined; not validated as a standalone direct-CAN command. Parameter update, not a switch. |
| `01` | Spare | — | Source slot; no useful command meaning established. Do not test. |
| `02` | Battery select | `02 29 64 64 04 00 00 01` | Source-defined candidate; not physically tested. Selector direction/state must be observed. |
| `03` | Water-pump toggle | `03 29 64 64 04 00 00 01` | BLE command physically tested; direct-CAN transmission not yet confirmed in the available test record. |
| `04` | System-power toggle | `04 29 64 64 04 00 01 00` | **Direct CAN physically tested; working.** |
| `05` | Cabin-lights toggle | `05 29 64 64 04 00 00 01` | Source-defined candidate; not physically tested. |
| `06` | Awning-lights toggle | `06 29 64 64 04 00 00 01` | **User reports working.** |
| `07` | Tank fill / tank heater toggle | `07 29 64 64 04 00 00 01` | Source-defined candidate; vehicle configuration dependent. Do not test until the fitted function is positively identified. |
| `08` | Entry-light toggle | `08 29 64 64 04 00 00 01` | Source-defined candidate; not physically tested. |
| `09` | Dimmer 1 toggle | `09 29 64 64 04 00 00 01` | Source-defined candidate; not physically tested as a direct-CAN write. |
| `0A` | Dimmer 2 toggle | `0A 29 64 64 04 00 00 01` | Source-defined candidate; not physically tested as a direct-CAN write. |
| `0B` | Both dimmers toggle | `0B 29 64 64 04 00 00 01` | Source-defined candidate; not physically tested. |
| `64` | Bluetooth pairing ON/OFF | `64 29 64 64 04 00 00 01` | **Direct CAN physically tested; pairing succeeded.** |
| `65` | Save settings | `65 29 64 64 04 00 00 01` | Source-defined service action; not tested. Do not send casually. |
| `66` | Reset settings | `66 29 64 64 04 00 00 01` | Source-defined service action; potentially destructive. **Do not test without a defined recovery plan.** |
| `67` | Calibrate ammeter | `67 29 64 64 04 00 00 01` | Source-defined calibration action; not tested. Do not test without the correct calibration procedure. |
| `68` | Bluetooth delete | `68 29 64 64 04 00 00 01` | Source-defined; **untested and potentially deletes existing Bluetooth pairings**. Do not send unless intentionally clearing pairings. |
| `69` | Alde 3020 set time | — | Source-defined; requires time payload/sequence not established. Do not send a guessed frame. |
| `6A` | Send heater times | — | Source-defined data-transfer action; timer payload/sequence not established. |
| `6B` | Send bulk data / request bulk update | `6B 29 64 64 04 00 00 01` | Seen in BLE capture and identified in source. Direct-CAN effect not independently verified; expect status refresh, not an appliance toggle. |
| `6C` | Heating boost ON/OFF | — | Source-defined; exact live boost parameters must be decoded first. Do not guess. |

**Important:** the candidate payloads above are engineering test vectors, not proof that every action accepts the same parameter bytes. The source routes these actions through a shared writer, but some functions require dynamic values or additional sequencing. Do not transmit the rows marked “do not test” or rows with missing payloads.

### 14.4 Bluetooth pairing and delete

Bluetooth pairing action `0x64` was sent directly over CAN using:

```text
CAN ID: 0B
Format: Standard 11-bit
DLC: 8
Data: 64 29 64 64 04 00 00 01
```

The user confirmed that pairing succeeded. This promotes action `0x64` from source-derived to **direct-CAN physically verified**.

Bluetooth delete is source-defined as action `0x68`, but has not been tested. The candidate vector is:

```text
CAN ID: 0B
Format: Standard 11-bit
DLC: 8
Data: 68 29 64 64 04 00 00 01
```

This action may remove existing pairings. It is documented for completeness only; do not transmit unless the explicit intention is to clear pairings and the system can be paired again afterwards.

### 14.5 Fridge direct-CAN equivalent — candidate only

The source-defined fridge settings write uses CAN-ID `0xB4`. The BLE packet tested for Auto mode / Mid setting / frame heater Off was:

```text
03 00 B4 00 01 02 00 00 00 00 00 00 00 00 00 00 00 00 00 00
```

Removing the four-byte BLE transport header gives this **candidate** direct-CAN frame:

```text
CAN ID: B4
Format: Standard 11-bit
DLC: 8
Data: 01 02 00 00 00 00 00 00
```

The fridge setting was confirmed by a subsequent BLE status read, but this 8-byte direct-CAN transmission has **not** been confirmed. Keep it labelled candidate until tested on the CAN bus.

### 14.6 Other source-defined read and write CAN IDs

These IDs are included so the CAN investigation has a consolidated reference. A BLE read request beginning `02 00 [ID low] 00` is a 20-byte BLE transport message; it is not itself an 8-byte direct-CAN payload.

| CAN ID | Direction / function | Evidence status |
|---:|---|---|
| `32`–`35` | PSU/system status channels | Read/status IDs observed |
| `5A`–`5B` | Warning status channels | Source-defined; reads observed |
| `83`–`87` | Levels, measurements and options/status | Source-defined; reads observed; some fields decoded |
| `88`–`8A` | Heating on-times and target temperatures | Source-defined status/read channels |
| `8C` | Fridge status | BLE read tested; status response observed |
| `8E` | Dometic AC status | Source-defined; not applicable to the user's separate Truma iNet X equipment |
| `AD` | Options/settings group 3 write | Source-defined; payload not validated |
| `AE` | Options/settings group 1 write | Source-defined; payload not validated |
| `AF` | Options/settings group 2 write | Source-defined; payload not validated |
| `B0`–`B2` | Heating schedule / target temperature writes | Source-defined; multi-message or structured payloads not validated |
| `B4` | Fridge settings write | BLE write tested; direct-CAN candidate documented above |
| `B6` | Dometic AC settings write | Source-defined; not applicable to the user's separate Truma iNet X equipment |
| `D8` | AL-KO ATC status | Source-defined status channel |

Do not construct direct-CAN write frames for `AD`–`B6` by guessing or simply stripping headers unless the complete payload format and required sequence are known.

### 14.7 Evidence status update

| Command | Current evidence |
|---|---|
| Power `04` | Direct CAN physically confirmed |
| Awning `06` | User reports working |
| Bluetooth pairing `64` | Direct CAN physically confirmed; pairing succeeded |
| Pump `03` | BLE physically confirmed; direct-CAN confirmation not established in current test record |
| Fridge `B4` | BLE write and status read confirmed; direct-CAN candidate not tested |
| Other action bytes | Source-derived; not physically confirmed unless stated above |

Keep source-derived candidates separate from confirmed commands in any future controller UI. A successful CAN transmission or HTTP 200 response is not proof that the Sargent acted; verify the physical result and relevant status response.


## 15. Dometic refrigerator — Sargent CAN command and status

The Dometic refrigerator is controlled through the Sargent EC635 system. It is separate from the Truma iNet X equipment.

### CAN identifiers

| CAN ID | Direction | Function | Evidence |
|---:|---|---|---|
| `0xB4` (180) | Write | Refrigerator operating mode, level/setting and frame-heater setting | BLE write tested; corresponding eight-byte CAN payload identified |
| `0x8C` (140) | Status | Refrigerator state and status/error fields | Status request and before/after response captured |

### Write command — CAN ID 0xB4

Tested BLE/NUS write:

```text
03 00 B4 00 01 02 00 00 00 00 00 00 00 00 00 00 00 00 00 00
```

Removing the four-byte BLE envelope gives the corresponding CAN data payload:

```text
01 02 00 00 00 00 00 00
```

CAN frame representation: Standard 11-bit identifier `0xB4`, DLC 8, data `01 02 00 00 00 00 00 00`.

| Data byte | Tested value | Meaning |
|---:|---:|---|
| 0 | `01` | Auto mode |
| 1 | `02` | Refrigerator level/setting selection |
| 2 | `00` | Frame heater Off |
| 3–7 | `00` | Not decoded; zero in this tested command |

Mode values identified in the application: `00` Off, `01` Auto, `02` Gas, `03` 12 V, `04` 230 V. The fridge has Off plus four selectable levels; the tested setting byte was `02`. Preserve the raw value rather than assigning an unverified user-facing level label.

### Status request and captured responses — CAN ID 0x8C

Tested BLE/NUS status request:

```text
02 00 8C 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00
```

Response before the write:

```text
04 00 8C 00 00 02 00 06 00 FF 1B 00 4D 4E 4F 50 51 52 53 54
```

Response after the write:

```text
04 00 8C 00 01 02 00 06 00 FF 1B 0A 4D 4E 4F 50 51 52 53 54
```

Removing the four-byte BLE envelope gives the eight-byte status data:

- Before: `00 02 00 06 00 FF 1B 00`
- After: `01 02 00 06 00 FF 1B 0A`

CAN frame representation: Standard 11-bit identifier `0x8C`, DLC 8.

| Status data byte | Before | After | Interpretation |
|---:|---:|---:|---|
| 0 | `00` | `01` | Mode changed Off → Auto |
| 1 | `02` | `02` | Level/setting unchanged |
| 2 | `00` | `00` | Frame heater Off |
| 3 | `06` | `06` | Temperature/status indication; observed during testing as “too hot” |
| 4 | `00` | `00` | Not decoded |
| 5 | `FF` | `FF` | Not decoded |
| 6 | `1B` | `1B` | Not decoded |
| 7 | `00` | `0A` | Error/status value changed to `0A` (decimal 10); meaning unknown |

The trailing bytes `4D 4E 4F 50 51 52 53 54` were present in both BLE responses. Their meaning is unknown and they are retained as raw capture data.

### Test result and evidence boundary

The user tested the BLE write and confirmed the fridge changed from Off to Auto. The subsequent `0x8C` status response reflected the change. This documents the tested fridge command and response path.

**Important transport distinction:** the 20-byte strings are BLE UART/NUS messages. The CAN identifiers and eight-byte payloads are the corresponding CAN representation after removing the four-byte BLE envelope. The available test record confirms the BLE control/status exchange; it does not independently confirm that the `0xB4` frame was transmitted directly by the ESP32 CAN interface. Keep that direct-CAN test status unverified until separately tested.

The `0A` status/error byte appeared after the successful mode change. Its meaning is unknown; do not assume it is harmless or hide it from diagnostics.
