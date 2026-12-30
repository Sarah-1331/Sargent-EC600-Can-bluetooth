//
//
//

// Heater Boost settings, Sargent Control Panel does not return these values they are only held by the App and transmitted on Heater Boost Switch on via Can ID 11
BoostHeat = 4;
BoostWater = 0;
BoostTime = 1;

loaded_day = 0;
loaded_hours = 0;
loaded_mins = 0;
loaded_room_temperature = 0;
loaded_water_temperature = 0;
// Data load positions - if Loaded data is in another position, just adjust these values and will update all loads
loaded_data_pos0 = 4;
loaded_data_pos1 = 5;
loaded_data_pos2 = 6;
loaded_data_pos3 = 7;
loaded_data_pos4 = 8;
loaded_data_pos5 = 9;
loaded_data_pos6 = 10;
loaded_data_pos7 = 11;

// Status 1 from PSU (50)
pump = 0;           // 1 on 0 off  is pump on
battSel = 0;        // 1 = vehicle 0 = leisure which battery is selected to power caravan
lights = 0;         // 1 on 0 off  
awnLight = 0;       // 1 on 0 off
fill_heaters = 0;   // 1 on 0 off (is dependant upon ID 134 switch 7) - Motorhome = Tank heater, Caravan = Tank Fill
engineR = 0;        // 1 yes 0 no  is engine running
mains = 0;          // 1 yes 0 no  is mains on
power = 0;          // 1 yes 0 no  is power on

function read_status1_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
        }
        return false;
    }

    pump = buffer[loaded_data_pos0];
    battSel = buffer[loaded_data_pos1];
    lights = buffer[loaded_data_pos2];
    awnLight = buffer[loaded_data_pos3];
    fill_heaters = buffer[loaded_data_pos4];
    engineR = buffer[loaded_data_pos5];
    mains = buffer[loaded_data_pos6];
    power = buffer[loaded_data_pos7];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Status 2 from PSU (51)
dim1Status = 0;     // 1 on 0 off
dim2Status = 0;     // 1 on 0 off
dim1Level = 0;      // current % level
dim2Level = 0;      // current % level
BTPair = 0;         // 1 yes 0 no  is bluetooth pairing active
fillProgress = 0;   // 1 yes 0 no  tank fill is currently operating Lower Nibble (1 or 0)
heaterBoost = 0;    // 1 = yes. 0 = no  Upper nibble (10000 or 000000)
solState = 0;       // Which source is Solar charging 0 = leisure, 1 = vehicle
solOn = 0;          // 1 yes 0 no is solar currently charging (A>100mA)

function read_status2_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 100)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 100)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos4] != 100)) {
        if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 1)) {
            if (debug == "on") {
                console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
            }
            return false;
        }
    }

    if ((buffer[loaded_data_pos5] != 0) && (buffer[loaded_data_pos5] != 1) && (buffer[loaded_data_pos5] != 16) && (buffer[loaded_data_pos5] != 17)) {
        if (debug == "on") {
            var tempLoadedPos = buffer[loaded_data_pos5];
            console.log("Error loaded_data_pos5 value out of range :" + tempLoadedPos);
        }
        return false;
    }
    if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
        }
        return false;
    }

    dim1Status = buffer[loaded_data_pos0];
    dim2Status = buffer[loaded_data_pos1];
    dim1Level = buffer[loaded_data_pos2];
    dim2Level = buffer[loaded_data_pos3];
    BTPair = buffer[loaded_data_pos4];

    if (buffer[loaded_data_pos5] == 0) {
        // what shall i do ?
        fillProgress = 0;
        heaterBoost = 0;
    }
    else if (buffer[loaded_data_pos5] == 1) {
        fillProgress = 1;
        heaterBoost = 0;
    }
    else if (buffer[loaded_data_pos5] == 16) {
        fillProgress = 0;
        heaterBoost = 1;
    }
    else if (buffer[loaded_data_pos5] == 17) {
        fillProgress = 1;
        heaterBoost = 1;
    };

    solState = buffer[loaded_data_pos6];
    solOn = buffer[loaded_data_pos7];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Status 3 & Warnings from PSU (52)
heatingNowId52 = 0;     // 4 to 30, 4=OFF, then 5 - 30 deg C
hotWaterNowId52 = 0;     // Alde 0=OFF, 1=Norml, 2=Boost,Truma 0=OFF, 1=Eco, 2=Hot,Whale 0=OFF, 1=ON
tankFillMH = 0;      // Tank filling for a motorhome only 0 or 1
heatingStatusId52 = 0;  // Bit0=Mains present,Bit1=Flame present,Bits 2 to 5 RFU,Bit6=Manual panel in use,Bit7=Ci-Bus response error
hotWaterStatusId52 = 0; // Bit0=Mains present,Bit1=Flame present,Bits 2 to 5 RFU,Bit6=Manual panel in use,Bit7=Ci-Bus response error
fridgeErrorId52 = 0;   // 0=OK, 1 to 53 - errors;
heatingErrorId52 = 0;    // 0=OK, 1 to 15 (see error list) Whale Only
hotWaterErrorId52 = 0;   // 0=OK, 1 to 15 (see error list) Whale Only

function read_status3_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 30)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 2)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 255)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }

    if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 255)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
        }
        return false;
    }

    if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 54)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 15)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 15)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
        }
        return false;
    }

    heatingNowId52 = buffer[loaded_data_pos0];
    hotWaterNowId52 = buffer[loaded_data_pos1];
    tankFillMH = buffer[loaded_data_pos2];

    heatingStatusId52 = buffer[loaded_data_pos3];
    AhMainsPresentId52 = heatingStatusId52 & 1;
    AhFlamePresentId52 = heatingStatusId52 >> 1;
    AhFlamePresentId52 &= 1;

    hotWaterStatusId52 = buffer[loaded_data_pos4];
    WhMainsPresentId52 = hotWaterStatusId52 & 1;
    WhFlamePresentId52 = hotWaterStatusId52 >> 1;
    WhFlamePresentId52 &= 1;

    fridgeErrorId52 = buffer[loaded_data_pos5];
    heatingErrorId52 = buffer[loaded_data_pos6];
    hotWaterErrorId52 = buffer[loaded_data_pos7];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Status 4 & Warnings from PSU (53)
vehicleTypeId53 = 0;     // Vehicle type setting 0=CV001 (Caravan), 1 = MH001 (Motorhome), 2 = unknown type no data loaded.
ModelYearId53 = 0;     // From CAN ID 13 data sent to PSU from PT1 - in format of 2017 = 17 etc.
PSUSerialId53 = 0;    // PSU Software Number - Sent to Control Panel i.e. 101

function read_status4_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 30)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 100)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    //if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 255)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
    //    }
    //    return false;
    //}

    //if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 255)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
    //    }
    //    return false;
    //}

    //if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 54)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
    //    }
    //    return false;
    //}
    //if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 15)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
    //    }
    //    return false;
    //}
    //if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 15)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
    //    }
    //    return false;
    //}

    vehicleTypeId53 = buffer[loaded_data_pos0];
    ModelYearId53 = buffer[loaded_data_pos1];
    PSUSerialId53 = buffer[loaded_data_pos2];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Warning 1 from PSU (90)
WFrost = 0;      // Frost warning active 0 = off, 1 = less <0 deg C with water in tanks
WVBatt = 0;         // Vehicle Voltage warning 0 = off,1=(<11.3), 2=(<10.9), 3=(>15.4)
WLBatt = 0;         // Leisure Voltage warning 0 = off, 1 =(<11.3), 2 =(<10.9), 3=(>15.4)
WFWL = 0;           // Fresh Level Warning 0 = off, 1= < 25%
WWWL = 0;           // Waste Level Warning 0 = off, 1 = 100%
WS1 = 0;            // Step warning buzzer 1 = step not in, engine running
WS2 = 0;            // Mains warning buzzer 1  mains on, engine running

function read_warnings1_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 3)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 3)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 53)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
        }
        return false;
    }
    WFrost = buffer[loaded_data_pos0];
    WVBatt = buffer[loaded_data_pos1];
    WLBatt = buffer[loaded_data_pos2];
    WFWL = buffer[loaded_data_pos3];
    WWWL = buffer[loaded_data_pos4];
    WS1 = buffer[loaded_data_pos5];
    WS2 = buffer[loaded_data_pos6];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Warning 2 from PSU (91)
CPSerial = 0;      // From PSU to EC630 i.e. 10 (range is 0-99)
PT1SWVersion = 0;  // From PT1 to PSU Via CAN ID 13. Equals current PT1 SW Version + 30 (previously this Byte was a counter 0 to 30) so we have to ensure it is actual PT1 SW Version not the old counter.
AhFlags = 0;        // Whale air heater status flags
AhMainsPresent = 0; // Whale air heater mains present
AhFlamePresent = 0; // Whale air heater gas present
WhFlags = 0;        // Whale water heater status flags
WhMainsPresent = 0; // Whale water heater Mains Present
WhFlamePresent = 0; // Whale water heater Gas Present
HeatingNow = 0;     // Current heating state - 4 to 30 - 4 = off then 5-30 = temp
HotWaterNow = 0;    // Current hot water state - based on Alde/Truma/Whale Setting
HeatingError = 0;   // Whale heating error reporting, 0 = ok then 1-15 error
HotWaterError = 0;  // Whale water error reporting, 0 = ok then 1-15 error

function read_warnings2_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 100)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 255)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 255)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 255)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos4] < 4) || (buffer[loaded_data_pos4] > 30)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 2)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 15)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 15)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
        }
        return false;
    }
    CPSerial = buffer[loaded_data_pos0];
    var tempPT1SWVersion = buffer[loaded_data_pos1];
    PT1SWVersion = tempPT1SWVersion - 30;
    WhFlags = buffer[loaded_data_pos2];
    WhMainsPresent = WhFlags & 1;
    WhFlamePresent = WhFlags >> 1;
    WhFlamePresent &= 1;

    AhFlags = buffer[loaded_data_pos3];
    AhMainsPresent = AhFlags & 1;
    AhFlamePresent = AhFlags >> 1;
    AhFlamePresent &= 1;

    HeatingNow = buffer[loaded_data_pos4];
    HotWaterNow = buffer[loaded_data_pos5];
    HeatingError = buffer[loaded_data_pos6];
    HotWaterError = buffer[loaded_data_pos7];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Levels 2 from PSU (131)
FWaterL = 0;        // Fresh water level 0-100%
WWaterL = 0;        // Waste water level 0-100%
ExtTL = 0;          // External Temperature Low Byte (change values to use Truma Kelvin Method)
ExtTH = 0;          // External Temperature High Byte (change values to use Truma Kelvin Method)
IntTL = 0;          // Internal Temperature Low Byte (change values to use Truma Kelvin Method)
IntTH = 0;          // Internal Temperature High Byte (change values to use Truma Kelvin Method)
PSUSerial = 0;    // PSU Software Number - Sent to Control Panel i.e. 101
ExtTemperature = 0;
IntTemperature = 0;
ACLimit = 4;        // AC Limit setting returned from PSU
// Below are test variables used to check temperatures before we write them to the real variables.
testExtTL = 0;          // External Temperature Low Byte (change values to use Truma Kelvin Method)
testExtTH = 0;          // External Temperature High Byte (change values to use Truma Kelvin Method)
testIntTL = 0;          // Internal Temperature Low Byte (change values to use Truma Kelvin Method)
testIntTH = 0;          // Internal Temperature High Byte (change values to use Truma Kelvin Method)
testExtTemperature = 0;
testIntTemperature = 0;

function read_levels2_from_PSU(buffer) {
    // Perform test on temperatures before loading values into real variables.
    testExtTL = buffer[loaded_data_pos2];
    testExtTH = buffer[loaded_data_pos3];
    testExtTemperature = testExtTL;
    testExtTemperature = testExtTemperature | (testExtTH << 8);
    testExtTemperature = (testExtTemperature - 2730) / 10;
    testIntTL = buffer[loaded_data_pos4];
    testIntTH = buffer[loaded_data_pos5];
    testIntTemperature = testIntTL;
    testIntTemperature = testIntTemperature | (testIntTH << 8);
    testIntTemperature = (testIntTemperature - 2730) / 10;
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 100)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 100)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((testExtTemperature < -50) || (testExtTemperature > 100)) {
        if (debug == "on") {
            console.log("Error External Temperature value out of range :" + testExtTemperature);
        }
        return false;
    }
    if ((testIntTemperature < -50) || (testIntTemperature > 100)) {
        if (debug == "on") {
            console.log("Error Internal Temperature value out of range :" + testIntTemperature);
        }
        return false;
    }
    if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 100)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 16)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
        }
        return false;
    }

    FWaterL = buffer[loaded_data_pos0];
    WWaterL = buffer[loaded_data_pos1];
    ExtTL = buffer[loaded_data_pos2];
    ExtTH = buffer[loaded_data_pos3];
    ExtTemperature = ExtTL;
    ExtTemperature = ExtTemperature | (ExtTH << 8);
    ExtTemperature = (ExtTemperature - 2730) / 10;
    IntTL = buffer[loaded_data_pos4];
    IntTH = buffer[loaded_data_pos5];
    IntTemperature = IntTL;
    IntTemperature = IntTemperature | (IntTH << 8);
    IntTemperature = (IntTemperature - 2730) / 10;
    PSUSerial = buffer[loaded_data_pos6];
    ACLimit = buffer[loaded_data_pos7];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Levels 3 from PSU (132)
VBattV = 0;         // Vehicle voltage (132 = 13.2v)
LBattV = 0;         // Leisure voltage (132 = 13.2v)
battAmp = 0;        // Current reading (21 = 2.1A)
battAState = 0;     // 0 = discharging, 1 = Charging
solAmp = 0;         // Current reading (21 = 2.1A)
ACAmps = 0;         // Current reading (21 = 2.1A) - Mains Supply
humidity = 0;       // Humidity 0 - 100 % scale
entrylight = 0;     //  0 = off 1 = on

function read_levels3_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 350)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 350)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 400)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 400)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 400)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 100)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
        }
        return false;
    }

    VBattV = buffer[loaded_data_pos0] / 10; // divide reading by 10 to get two decimal places
    LBattV = buffer[loaded_data_pos1] / 10;  // divide reading by 10 to get two decimal places
    battAmp = buffer[loaded_data_pos2] / 10; // divide reading by 10 to get two decimal places
    battAState = buffer[loaded_data_pos3]; // 0 or 1 setting decides if BattAmp is positive or negative drain on battery
    solAmp = buffer[loaded_data_pos4] / 10; // divide reading by 10 to get two decimal places
    ACAmps = buffer[loaded_data_pos5] / 10; // divide reading by 10 to get two decimal places
    humidity = buffer[loaded_data_pos6];
    entrylight = buffer[loaded_data_pos7];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Current Options/ Settings 3 from PSU (133)
Electric = 0;       // Alde 0=Off, 1=1KW, 2=2KW, 3=3KW,Truma 0=GAS, 1=MIX1, 2=MIX2, 3=EL1, 4=EL2,whale 0=OFF, 1=GAS, 2=EL1, 3=EL2, 4=MIX1, 5=MIX2
Gas = 0;            // Alde 0=off, 1=on (use gas),Truma <this setting is skipped>,Whale 0=OFF, 1=FAN, 2=GAS, 3=EL1, 4=EL2, 5=EL3
Heat = 0;           // 0=None, 1=Alde, 2= Truma CP+, 3=Whale
Cool = 0;           // 0=None, 1=Truma, 2=Dometic 3=Truma Aventa E, 4=Truma Saphir CRC, 5=Truma Saphir C
Fridge = 0;         // 0=None, 1=Dometic1, 2=Dometic2, 3=Thetford
ATC = 0;            // 0=None, 1=Al-Ko1, 2=Al-Ko2
Enroute = 0;           // 0=None, 1=Active
Mod1 = 0;           // 0 = none

function read_options3_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 99)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 99)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 99)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 99)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 99)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 99)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 99)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 99)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
        }
        return false;
    }

    Electric = buffer[loaded_data_pos0];
    Gas = buffer[loaded_data_pos1];
    Heat = buffer[loaded_data_pos2];
    Cool = buffer[loaded_data_pos3];
    Fridge = buffer[loaded_data_pos4];
    ATC = buffer[loaded_data_pos5];
    if (ATC == 0) {
        $("#atcIndexButton").hide();
    } else {
        $("#atcIndexButton").show();
    }
    Enroute = buffer[loaded_data_pos6];
    Mod1 = buffer[loaded_data_pos7];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

function write_options3_from_PSU(responseSwitch) {
    sendBuffer[0] = BT_CMD_RET;
    sendBuffer[1] = DUMMY;
    sendBuffer[2] = change_options_settings3;
    sendBuffer[3] = change_options_settings3 >> 8;
    sendBuffer[4] = Electric;
    sendBuffer[5] = Gas;
    sendBuffer[6] = Heat;
    sendBuffer[7] = Cool;
    sendBuffer[8] = Fridge;
    sendBuffer[9] = ATC;
    sendBuffer[10] = Enroute;
    sendBuffer[11] = Mod1;
    for (i = 12; i < MESSAGE_LENGTH ; i++) {
        sendBuffer[i] = DUMMY;
    }
    write_to_CAN_CP_update(responseSwitch);
};

// Current Options/ Settings 1 from PSU (134) - Not app Controlled
stepAuto = 0;           // Step automation Setting 0=none,1=lock,2=unlock,3=both
stepTime = 0;           // Step run time (approx 20th second), 0-50 (default is 30)
awnLightAutomation = 0; // Select Awning light automation, 0 =none,1=lock,2=unlock,3=both
awnTime = 0;            // Awning light time 0-60 seconds  0 to 150s 
solarTo = 0;            // Solar charge to, 0=leisure, 1=vehicle, 2=smart
charging = 0;           // Charging mode 0=normal, 1=smart
ledPwm = 0;             // LED PWM (low,normal,high) 0=low,1=normal,2=high
vehicleType = 0;        // Vehicle type setting 0=CV001 (Caravan), 1 = MH001 (Motorhome), 2 = unknown type no data loaded.

function read_options1_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 3)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 20) || (buffer[loaded_data_pos1] > 120)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 3)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 150)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 2)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 2)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
        }
        return false;
    }
    stepAuto = buffer[loaded_data_pos0];
    stepTime = buffer[loaded_data_pos1];
    awnLightAutomation = buffer[loaded_data_pos2];
    awnTime = buffer[loaded_data_pos3];
    solarTo = buffer[loaded_data_pos4];
    charging = buffer[loaded_data_pos5];
    ledPwm = buffer[loaded_data_pos6];
    vehicleType = buffer[loaded_data_pos7];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Current Options/ Settings 2 from PSU (135)
keyBeep = 0;        // 0=off 1 = on -- Key beep on/off
backLightTime = 0;  // 0=permanent, 0-200seconds Backlight on time
WAlarm = 0;         // 0=off 1 = on - water level alarms on/off
LEDDim = 0;         // 0=permanent, 0-200seconds CP LED dim out time
THeaters = 0;        // Motorhome Tank Heaters fitted 0 = no, 1 = yes.
trigMode = 0;       // 0=Alarm, 1 = engine = Tracker trigger mode
heatingMode = 0;    // Heating mode 0=manual, 1 = Timer, 2 = Remote
tanks = 0;          // 0=none,1=fresh,2=waste,3=both Tanks Enabled

function read_options2_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 200)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 200)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 2)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 3)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
        }
        return false;
    }

    keyBeep = buffer[loaded_data_pos0];
    backLightTime = buffer[loaded_data_pos1];
    WAlarm = buffer[loaded_data_pos2];
    LEDDim = buffer[loaded_data_pos3];
    THeaters = buffer[loaded_data_pos4];
    trigMode = buffer[loaded_data_pos5];
    heatingMode = buffer[loaded_data_pos6];
    tanks = buffer[loaded_data_pos7];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

function write_options2_from_PSU(responseSwitch) {
    sendBuffer[0] = BT_CMD_RET;
    sendBuffer[1] = DUMMY;
    sendBuffer[2] = change_options_settings2;
    sendBuffer[3] = change_options_settings2 >> 8;
    sendBuffer[4] = keyBeep;
    sendBuffer[5] = backLightTime;
    sendBuffer[6] = WAlarm;
    sendBuffer[7] = LEDDim;
    sendBuffer[8] = THeaters;
    sendBuffer[9] = trigMode;
    sendBuffer[10] = heatingMode;
    sendBuffer[11] = tanks;
    for (i = 12; i < MESSAGE_LENGTH ; i++) {
        sendBuffer[i] = DUMMY;
    }
    write_to_CAN_CP_update(responseSwitch);
};

// Current Options/ Settings 4 from PSU (140)
fridgeMode = 0;     // 0=off, 1=Auto, 2=Gas, 3=12V, 4=230V
fridgeSetting = 0;  // 1=Min, 2,  3=Mid, 4, 5=Max (0 to 4 on CAN Data)
fridgeFHeater = 0;  // 0=off, 1=on // Motorhome Only.
fridgeTemp = 0;     // 0=too cold, 1 cold(--), 2 cold(-), 3=optimal, 4 warm(+), 5 warm(++), 6=too hot
fridgeManual = 0;   // 0=no, 1=Manual Mode
fridgeDoorLB = 0;   // 16 bit number, 0 - 65535
fridgeDoorHB = 0;   // 16 bit number, 0 - 65535
fridgeError = 0;    // 0=OK, 1 to 53 = errors

function read_options4_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 5)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 4)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 6)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 1)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 255)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 255)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 53)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
        }
        return false;
    }

    fridgeMode = buffer[loaded_data_pos0];
    fridgeSetting = buffer[loaded_data_pos1];
    fridgeFHeater = buffer[loaded_data_pos2];
    fridgeTemp = buffer[loaded_data_pos3];
    fridgeManual = buffer[loaded_data_pos4];
    fridgeDoorLB = buffer[loaded_data_pos5];
    fridgeDoorHB = buffer[loaded_data_pos6];
    fridgeError = buffer[loaded_data_pos7];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

function write_options4_from_PSU(responseSwitch) {
    sendBuffer[0] = BT_CMD_RET;
    sendBuffer[1] = DUMMY;
    sendBuffer[2] = change_options_settings4;
    sendBuffer[3] = change_options_settings4 >> 8;
    sendBuffer[4] = fridgeMode;
    sendBuffer[5] = fridgeSetting;
    sendBuffer[6] = fridgeFHeater;
    sendBuffer[7] = DUMMY;
    sendBuffer[8] = DUMMY;
    sendBuffer[9] = DUMMY;
    sendBuffer[10] = DUMMY;
    sendBuffer[11] = DUMMY;
    for (i = 12; i < MESSAGE_LENGTH ; i++) {
        sendBuffer[i] = DUMMY;
    }
    write_to_CAN_CP_update(responseSwitch);
};

// Dometic Aircon from PSU (142)
dometicACMode = 0;     // Off, Auto, Dry, Cool, Fan, iFeel,Heat
dometicACLighting = 0;  // (0=off, 1=on, 2=dimmer)
dometicACFanspeed = 0;  // 0=slow…. 3=fastest,4 = Auto
dometicACTargetTemp = 0;     // 0-15 = actual 16-31 (0+16=16)
dometicACiFeelTemp = 0;   // 0-15 = actual 16-31 (0+16=16)

function read_dometic_aircon_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 6)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 2)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    //if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 1)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
    //    }
    //    return false;
    //}
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 4)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos4] < 16) || (buffer[loaded_data_pos4] > 31)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 31)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
        }
        return false;
    }
    //if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 255)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
    //    }
    //    return false;
    //}
    //if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 53)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
    //    }
    //    return false;
    //}

    dometicACMode = buffer[loaded_data_pos0];
    dometicACLighting = buffer[loaded_data_pos1];

    dometicACFanspeed = buffer[loaded_data_pos3];
    dometicACTargetTemp = buffer[loaded_data_pos4];
    dometicACiFeelTemp = buffer[loaded_data_pos5];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

function write_dometic_aircon_from_PSU(responseSwitch) {
    sendBuffer[0] = BT_CMD_RET;
    sendBuffer[1] = DUMMY;
    sendBuffer[2] = change_dometic_aircon_settings;
    sendBuffer[3] = change_dometic_aircon_settings >> 8;
    sendBuffer[4] = dometicACMode;
    sendBuffer[5] = dometicACLighting;
    sendBuffer[6] = DUMMY;
    sendBuffer[7] = dometicACFanspeed;
    sendBuffer[8] = dometicACTargetTemp;
    sendBuffer[9] = dometicACiFeelTemp;
    sendBuffer[10] = DUMMY;
    sendBuffer[11] = DUMMY;
    for (i = 12; i < MESSAGE_LENGTH ; i++) {
        sendBuffer[i] = DUMMY;
    }
    write_to_CAN_CP_update(responseSwitch);
};

//var AL_KO_ATC = 216;               // read only
AtcStatus = 0;       // Bits 0 to 2, ATC Status LED, Bits 3 & 4, Histogram, Bits 5 to 7, Actuator Status
AtcStatusLED = 0;           // This will be declared by AtcStatus
AtcHistogram = 0;           // This will be declared by AtcStatus
AtcActuatorStatus = 0;      // This will be declared by AtcStatus
AtcVoltage = 0;       // VDC x10, 128 = 12.8V

function read_ATC_Data_from_PSU(buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 255)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 350)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    //if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 3)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
    //    }
    //    return false;
    //}
    //if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 2)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
    //    }
    //    return false;
    //}
    //if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 2)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
    //    }
    //    return false;
    //}
    //if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 1)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
    //    }
    //    return false;
    //}
    //if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 1)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
    //    }
    //    return false;
    //}
    //if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 1)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
    //    }
    //    return false;
    //}

    AtcStatus = buffer[loaded_data_pos0]; // This requires Function to Read Bit positions (Require more info from Dave).
    AtcStatusLED = AtcStatus & 7;
    AtcHistogram = AtcStatus >> 3;
    AtcHistogram &= 3;
    AtcActuatorStatus = AtcStatus >> 5;
    AtcActuatorStatus &= 7;

    AtcVoltage = buffer[loaded_data_pos1] / 10; // divide reading by 10 to get two decimal places
    //notKnown = buffer[loaded_data_pos2];
    //notKnown = buffer[loaded_data_pos3];
    //notKnown = buffer[loaded_data_pos4];
    //notKnown = buffer[loaded_data_pos5];
    //notKnown = buffer[loaded_data_pos6];
    //notKnown = buffer[loaded_data_pos7];

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

function refreshpages() {

    if (firstload == "false") {
        if (activePage == "atc") {
            updateAtcView();
            updateAtcData();
        };
        if (activePage == "lighting") {
            lightingButtonsDisableEnable();
            updatelightingswitches();
            refreshdimmersliders();
        };
        if (activePage == "water") {
            refresh_internal_external_temp("Water");
            waterButtonsDisableEnable();
            updatewaterswitches();
            refreshwatersliders();
        };
        if (activePage == "dometicFridge") {
            refrigerationButtonsDisableEnable();
            updaterefrigerationswitches();
        };
        if (activePage == "dometicAirCon") {
            dometicAirConButtonsDisableEnable();
            updateredometicAirConswitches();
        };
        if (activePage == "trumaACAirCon") {
            trumaACAirConButtonsDisableEnable(); // This is my new test page that i put in (philip)
            updateretrumaACAirConswitches();
        }
        if (activePage == "heating") {
        };
        if (activePage == "fridge") {
        };
        if (activePage == "aircon") {
        };
        if (activePage == "heating_Alde") {
            refresh_internal_external_temp("Alde");
            show_hide_timersAlde();
            heatingButtonsDisableEnableAlde();
            updateheatingswitchesAlde();
        };
        if (activePage == "heating_Truma") {
            refresh_internal_external_temp("Truma");
            show_hide_timersTruma();
            heatingButtonsDisableEnableTruma();
            updateheatingswitchesTruma();
        };
        if (activePage == "heating_Whale") {
            refresh_internal_external_temp("Whale");
            show_hide_timersWhale();
            heatingButtonsDisableEnableWhale();
            updateheatingswitchesWhale();
        };
        if (activePage == "power") {
            refreshpowersliders();
            powerButtonsDisableEnable();
            updatepowerswitches();
        };
        if (activePage == "tracking") {
            RemoteAppButtonsDisableEnable();
            updateRemoteAppswitches();
        };
        if (activePage == "RemoteLevels") {
            RArefreshpowersliders();
            RArefreshwatersliders();
            RArefresh_internal_external_temp();
        };
        if (activePage == "mapping") {
            //UpdateMappingPage()
        };
        if (activePage == "manuals") {
            updateManuals();
        };
        if (activePage == "about") {
            apphardwareupdate();
        };
        if (activePage == "dealerinfo") {
            UpdateDealerInfo();
        };

    } else if (firstload == "true") {
        if (activePage == "atc") {
            updateAtcView();
            updateAtcData();
        };
        if (activePage == "lighting") {
            lightingButtonsDisableEnable();
            updatelightingswitches();
            refreshdimmersliders();
        };
        if (activePage == "water") {
            refresh_internal_external_temp("Water");
            waterButtonsDisableEnable();
            updatewaterswitches();
            refreshwatersliders();
        };
        if (activePage == "dometicFridge") {
            refrigerationButtonsDisableEnable();
            updaterefrigerationswitches();
        };
        if (activePage == "dometicAirCon") {
            dometicAirConButtonsDisableEnable();
            updateredometicAirConswitches();
        };
        if (activePage == "trumaACAirCon") { // This is my new test page that i put in (philip)
            trumaACAirConButtonsDisableEnable();
            updateretrumaACAirConswitches();
        };
        if (activePage == "heating") {
        };
        if (activePage == "fridge") {
        };
        if (activePage == "aircon") {
        };
        if (activePage == "heating_Alde") {
            refresh_internal_external_temp("Alde");
            show_hide_timersAlde();
            heatingButtonsDisableEnableAlde();
            updateheatingswitchesAlde();
        };
        if (activePage == "heating_Truma") {
            refresh_internal_external_temp("Truma");
            show_hide_timersTruma();
            heatingButtonsDisableEnableTruma();
            updateheatingswitchesTruma();
        };
        if (activePage == "heating_Whale") {
            refresh_internal_external_temp("Whale");
            show_hide_timersWhale();
            heatingButtonsDisableEnableWhale();
            updateheatingswitchesWhale();
        };
        if (activePage == "power") {
            refreshpowersliders();
            powerButtonsDisableEnable();
            updatepowerswitches();
        };
        if (activePage == "tracking") {
            RemoteAppButtonsDisableEnable();
            updateRemoteAppswitches();
        };
        if (activePage == "RemoteLevels") {
            RArefreshpowersliders();
            RArefreshwatersliders();
            RArefresh_internal_external_temp();
        };
        if (activePage == "mapping") {
            LoadSingleVehicleMap(uniquePageNumber, VDAssetID, VDDealerID);
        };
        if (activePage == "manuals") {
            updateManuals();
        };
        if (activePage == "about") {
            apphardwareupdate();
        };
        if (activePage == "dealerinfo") {
            UpdateDealerInfo();
        };
    };
};

// Current Heating System on Times from PSU (136)
timesDay = 0;       // 0 = All week, 1 = monday
time1 = 0;     // 15 min steps, 95 = 11:45
time2 = 0;     // 15 min steps, 95 = 11:45
time3 = 0;     // 15 min steps, 95 = 11:45     
time4 = 0;     // 15 min steps, 95 = 11:45

function read_heating_times_from_PSU(currentPage, buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 8)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 95)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 95)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 95)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 95)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
        }
        return false;
    }
    // Below code not required yet as we only user 4 heat switches currently
    /*
        if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 95)) {
            if (debug == "on") {
                console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
            }
            return false;
        }
        if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 95)) {
            if (debug == "on") {
                console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
            }
            return false;
        }
        if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 95)) {
            if (debug == "on") {
                console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
            }
            return false;
        }
        */
    timesDay = buffer[loaded_data_pos0];
    findDay(timesDay);
    time1 = buffer[loaded_data_pos1];
    loadTime(time1);
    $("#" + loaded_day + "_timer" + currentPage + " #hour_timer_1" + currentPage).val(loaded_hours);
    $("#" + loaded_day + "_timer" + currentPage + " #min_timer_1" + currentPage).val(loaded_mins);
    time2 = buffer[loaded_data_pos2];
    loadTime(time2);
    $("#" + loaded_day + "_timer" + currentPage + " #hour_timer_2" + currentPage).val(loaded_hours);
    $("#" + loaded_day + "_timer" + currentPage + " #min_timer_2" + currentPage).val(loaded_mins);
    time3 = buffer[loaded_data_pos3];
    loadTime(time3);
    $("#" + loaded_day + "_timer" + currentPage + " #hour_timer_3" + currentPage).val(loaded_hours);
    $("#" + loaded_day + "_timer" + currentPage + " #min_timer_3" + currentPage).val(loaded_mins);
    time4 = buffer[loaded_data_pos4];
    loadTime(time4);
    $("#" + loaded_day + "_timer" + currentPage + " #hour_timer_4" + currentPage).val(loaded_hours);
    $("#" + loaded_day + "_timer" + currentPage + " #min_timer_4" + currentPage).val(loaded_mins);
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Current Heating System Target Room Temperature from PSU (137)
heatDay = 0;    // 0 = All week, 1 = monday
heat1 = 0;      // 0 = off, 1-35deg C
heat2 = 0;      // 0 = off, 1-35deg C
heat3 = 0;      // 0 = off, 1-35deg C
heat4 = 0;      // 0 = off, 1-35deg C

function read_heating_room_temperature_from_PSU(currentPage, buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 8)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 4) || (buffer[loaded_data_pos1] > 30)) {
        if (buffer[loaded_data_pos1] != 0) {
            if (debug == "on") {
                console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
            }
            return false;
        } else { buffer[loaded_data_pos1] = 4; };
    }
    if ((buffer[loaded_data_pos2] < 4) || (buffer[loaded_data_pos2] > 30)) {
        if (buffer[loaded_data_pos2] != 0) {
            if (debug == "on") {
                console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
            }
            return false;
        } else { buffer[loaded_data_pos2] = 4; };
    }
    if ((buffer[loaded_data_pos3] < 4) || (buffer[loaded_data_pos3] > 30)) {
        if (buffer[loaded_data_pos3] != 0) {
            if (debug == "on") {
                console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
            }
            return false;
        } else { buffer[loaded_data_pos3] = 4; };
    }
    if ((buffer[loaded_data_pos4] < 4) || (buffer[loaded_data_pos4] > 30)) {
        if (buffer[loaded_data_pos4] != 0) {
            if (debug == "on") {
                console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
            }
            return false;
        } else { buffer[loaded_data_pos4] = 4; };
    }
    // Below code not required yet as we only user 4 heat switches currently
    /*   if ((buffer[loaded_data_pos5] < 4) || (buffer[loaded_data_pos5] > 30)) {
           if (debug == "on") {
               console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
           }
           return false;
       }
       if ((buffer[loaded_data_pos6] < 4) || (buffer[loaded_data_pos6] > 30)) {
           if (debug == "on") {
               console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
           }
           return false;
       }
       if ((buffer[loaded_data_pos7] < 4) || (buffer[loaded_data_pos7] > 30)) {
           if (debug == "on") {
               console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
           }
           return false;
       }
       */
    heatDay = buffer[loaded_data_pos0];
    findDay(heatDay);
    heat1 = buffer[loaded_data_pos1];
    $("#" + loaded_day + "_timer" + currentPage + " #temp_range_1" + currentPage).val(heat1);
    heat2 = buffer[loaded_data_pos2];
    $("#" + loaded_day + "_timer" + currentPage + " #temp_range_2" + currentPage).val(heat2);
    heat3 = buffer[loaded_data_pos3];
    $("#" + loaded_day + "_timer" + currentPage + " #temp_range_3" + currentPage).val(heat3);
    heat4 = buffer[loaded_data_pos4];
    $("#" + loaded_day + "_timer" + currentPage + " #temp_range_4" + currentPage).val(heat4);
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Current Heating System Target Water Temperature from PSU (138)
waterDay = 0;   // 0 = All week, 1 = monday
water1 = 0;     // 0 = off, 1=40, 2 =60, 3=boost
water2 = 0;     // 0 = off, 1=40, 2 =60, 3=boost
water3 = 0;     // 0 = off, 1=40, 2 =60, 3=boost
water4 = 0;     // 0 = off, 1=40, 2 =60, 3=boost

function read_heating_water_temperature_from_PSU(currentPage, buffer) {
    if ((buffer[loaded_data_pos0] < 0) || (buffer[loaded_data_pos0] > 8)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos0 value out of range :" + buffer[loaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 3)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos2] < 0) || (buffer[loaded_data_pos2] > 3)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos2 value out of range :" + buffer[loaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos3] < 0) || (buffer[loaded_data_pos3] > 3)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos3 value out of range :" + buffer[loaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[loaded_data_pos4] < 0) || (buffer[loaded_data_pos4] > 3)) {
        if (debug == "on") {
            console.log("Error loaded_data_pos4 value out of range :" + buffer[loaded_data_pos4]);
        }
        return false;
    }
    // Below code not required yet as we only user 4 heat switches currently
    /*   if ((buffer[loaded_data_pos5] < 0) || (buffer[loaded_data_pos5] > 3)) {
           if (debug == "on") {
               console.log("Error loaded_data_pos5 value out of range :" + buffer[loaded_data_pos5]);
           }
           return false;
       }
       if ((buffer[loaded_data_pos6] < 0) || (buffer[loaded_data_pos6] > 3)) {
           if (debug == "on") {
               console.log("Error loaded_data_pos6 value out of range :" + buffer[loaded_data_pos6]);
           }
           return false;
       }
       if ((buffer[loaded_data_pos7] < 0) || (buffer[loaded_data_pos7] > 3)) {
           if (debug == "on") {
               console.log("Error loaded_data_pos7 value out of range :" + buffer[loaded_data_pos7]);
           }
           return false;
       }
       */
    waterDay = buffer[loaded_data_pos0];
    findDay(waterDay);
    water1 = buffer[loaded_data_pos1];
    $("#" + loaded_day + "_timer" + currentPage + " #water_timer_1" + currentPage).val(water1);
    water2 = buffer[loaded_data_pos2];
    $("#" + loaded_day + "_timer" + currentPage + " #water_timer_2" + currentPage).val(water2);
    water3 = buffer[loaded_data_pos3];
    $("#" + loaded_day + "_timer" + currentPage + " #water_timer_3" + currentPage).val(water3);
    water4 = buffer[loaded_data_pos4];
    $("#" + loaded_day + "_timer" + currentPage + " #water_timer_4" + currentPage).val(water4);

    if (currentPage === "Alde") {
        refresh_heat_timersAlde();
    } else if (currentPage === "Truma") {
        refresh_heat_timersTruma();
    } else if (currentPage === "Whale") {
        refresh_heat_timersWhale();
    }

    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

function loadTime(data) {
    loaded_hours = (data) / 4;
    loaded_mins = (data) % 4;
    loaded_hours = Math.floor(loaded_hours);
    loaded_mins = loaded_mins * 15;
};

function findDay(data) {
    switch (data) {
        case 0:
            loaded_day = "all";
            break;
        case 1:
            loaded_day = "mon";
            break;
        case 2:
            loaded_day = "tue";
            break;
        case 3:
            loaded_day = "wed";
            break;
        case 4:
            loaded_day = "thu";
            break;
        case 5:
            loaded_day = "fri";
            break;
        case 6:
            loaded_day = "sat";
            break;
        case 7:
            loaded_day = "sun";
            break;
        default:
            alert("loaded_day is not correct");
            break;
    };
};




