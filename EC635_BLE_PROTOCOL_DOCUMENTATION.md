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
