# Sargent EC635 BLE Protocol Documentation

**Status:** Active reverse-engineering record  
**Repository:** `Sarah-1331/bluetooth`  
**Document scope:** EC635 Bluetooth Low Energy interface and the first physically verified control command.

---

## 1. Executive summary

The Sargent EC635 Bluetooth interface accepts raw binary commands over a Nordic UART Service (NUS) characteristic.

The awning-light toggle command documented below has been tested against the installed system using a BLE client. The first transmission switched the awning light **ON**; the second transmission of the same command switched it **OFF**.

This is a physically verified result, not merely a command inferred from application code or a packet capture.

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

## 4. Received data observed during the test

The following 20-byte sequence was reported after the transmissions:

```text
4142434445464748494A4B4C4D4E4F5051525354
```

This is the byte sequence `0x41` through `0x54` (ASCII `A` through `T`).

A timestamp was supplied for the second observation: **08:12:43.053**. The first observation was also reported with the same byte sequence.

The available test notes do not establish that this sequence is a state-specific acknowledgement. It is therefore recorded as observed receive data, not as proof of the awning-light state. The physical ON/OFF switching is the confirmation of the command.

## 5. Packet interpretation and reverse-engineering evidence

The command begins with:

```text
03 00 0B 00
```

This is consistent with the application's CAN-ID-11 write path identified during reverse engineering.

The command body includes:

| Byte offset (zero-based) | Value | Current interpretation |
|---:|---:|---|
| 0–3 | `03 00 0B 00` | CAN-ID-11 write header |
| 4 | `06` | Command value associated with the awning-light toggle |
| 5 | `29` | PSU serial value 41 (decimal), matching the observed unit's selected CAN-ID-11 route |
| 6 | `64` | Value 100 |
| 7 | `64` | Value 100 |
| 8 | `04` | Application data field |
| 9 | `00` | Application data field |
| 10 | `00` | Application data field |
| 11 | `01` | Application data field |
| 12–19 | `00` | Zero-filled trailing bytes |

The byte-level meanings beyond the identified header, command value, and serial-related field remain provisional unless independently confirmed. Do not assume every field's semantic meaning from this table alone.

### Application-code findings

Reverse engineering of the Swift Command application identified two awning-light command routes selected by PSU serial:

- The lower-serial route queues an internal selector `501` and command value `06`.
- The other route uses selector `502`.

The observed PSU serial is 41 (`0x29`), which selects the CAN-ID-11 route. The value `501` is an internal application queue/dispatcher selector; it is **not** transmitted as byte `F5`. The captured BLE write contains `06` at byte offset 4.

The application method and the captured packet were consistent with the exact 20-byte command that subsequently passed the physical ON/OFF test.

## 6. BLE service usage

For a manual test with a BLE utility such as LightBlue:

1. Connect to `SWIFT_BLE`.
2. Open the NUS service.
3. Enable notifications on the TX characteristic (`6e400003-b5a3-f393-e0a9-e50e24dcca9e`).
4. Write the raw HEX command to the RX characteristic (`6e400002-b5a3-f393-e0a9-e50e24dcca9e`).
5. Send the command only once for each desired toggle.

Use raw HEX/binary mode. Sending the characters as ordinary text would transmit ASCII characters rather than the 20 binary bytes.

## 7. Safety and implementation notes

- This command is a **toggle**. Repeated or automatic retries can reverse the light again.
- Do not treat a successful BLE write as proof that the physical output changed.
- For an ESP32 implementation, subscribe to TX notifications and keep command transmission separate from receive parsing.
- Before implementing state-aware control, establish a reliable way to determine the current light state. Do not assume the observed A–T byte sequence is a state response.
- Preserve this exact tested packet as the reference test vector.

## 8. Evidence classification

| Finding | Status |
|---|---|
| Device advertises as `SWIFT_BLE` | Observed |
| NUS service and RX/TX UUIDs | Identified |
| 20-byte command packet | Captured and physically tested |
| First send switches awning light ON | Physically confirmed |
| Second send switches awning light OFF | Physically confirmed |
| Packet uses CAN-ID-11 path for PSU serial 41 | Supported by application analysis and capture |
| Meaning of every payload byte | Not fully established |
| A–T receive sequence is an acknowledgement/state report | Not established |

---

## 9. Next investigation

Use the same evidence standard for each additional function: trace the application's command path, correlate it with existing BLE writes and notifications, then verify the exact candidate command against the physical output. Keep unverified candidates clearly marked and separate from confirmed commands.

**First confirmed control vector:** Awning-light toggle  
**Raw HEX:** `03000B0006296464040000010000000000000000`
