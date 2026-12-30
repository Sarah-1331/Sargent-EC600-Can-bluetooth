
// Heater Boost settings, Sargent Control Panel does not return these values they are only held by the App and transmitted on Heater Boost Switch on via Can ID 11
RABoostHeat= 0;
RABoostWater = 0;
RABoostTime = 0;

RAloaded_day = 0;
RAloaded_hours = 0;
RAloaded_mins = 0;
RAloaded_room_temperature = 0;
RAloaded_water_temperature = 0;
// Data load positions - if Loaded data is in another position, just adjust these values and will update all loads
RAloaded_data_pos0 = 9;   // Normal BT is pos4, remote commences at position 9.
RAloaded_data_pos1 = 10;
RAloaded_data_pos2 = 11;
RAloaded_data_pos3 = 12;
RAloaded_data_pos4 = 13;
RAloaded_data_pos5 = 14;
RAloaded_data_pos6 = 15;
RAloaded_data_pos7 = 16;

function RArefreshpages() {
    activePage = $.mobile.activePage.attr('id')
    RemoteAppButtonsDisableEnable();
    updateRemoteAppswitches();
    if (activePage == "RemoteLevels") {
        RArefreshpowersliders();
        RArefreshwatersliders();
        RArefresh_internal_external_temp();
        RAupdatepowerswitches();
    };
};

// Status 1 from PSU (50)
RApump = 0;           // 1 on 0 off  is RApump on
RAbattSel = 0;        // 1 = vehicle 0 = leisure which battery is selected to RApower caravan
RAlights = 0;         // 1 on 0 off  
RAawnLight = 0;       // 1 on 0 off
RAfill_heaters = 0;   // 1 on 0 off (is dependant upon ID 134 switch 7) - Motorhome = Tank heater, Caravan = Tank Fill
RAengineR = 0;        // 1 yes 0 no  is engine running
RAmains = 0;          // 1 yes 0 no  is RAmains on
RApower = 0;          // 1 yes 0 no  is RApower on

function RAread_status1_from_PSU(buffer) {
    if (debug == "on") {
        console.log("RAread_status1_from_PSU");
    }
    if ((buffer[RAloaded_data_pos0] < 0) || (buffer[RAloaded_data_pos0] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos0 value out of range :" + buffer[RAloaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos1] < 0) || (buffer[RAloaded_data_pos1] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos1 value out of range :" + buffer[RAloaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos2] < 0) || (buffer[RAloaded_data_pos2] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos2 value out of range :" + buffer[RAloaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos3] < 0) || (buffer[RAloaded_data_pos3] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos3 value out of range :" + buffer[RAloaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos4] < 0) || (buffer[RAloaded_data_pos4] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos4 value out of range :" + buffer[RAloaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos5] < 0) || (buffer[RAloaded_data_pos5] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos5 value out of range :" + buffer[RAloaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos6] < 0) || (buffer[RAloaded_data_pos6] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos6 value out of range :" + buffer[RAloaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos7] < 0) || (buffer[RAloaded_data_pos7] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos7 value out of range :" + buffer[RAloaded_data_pos7]);
        }
        return false;
    }
    if (RAtransmitStatus != RAupdateOverride) {
        RApump = buffer[RAloaded_data_pos0];
        RAbattSel = buffer[RAloaded_data_pos1];
        RAlights= buffer[RAloaded_data_pos2];
        RAawnLight = buffer[RAloaded_data_pos3];
        RAfill_heaters = buffer[RAloaded_data_pos4];
        RAengineR = buffer[RAloaded_data_pos5];
        RAmains = buffer[RAloaded_data_pos6];
        RApower = buffer[RAloaded_data_pos7];
    }
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Status 2 from PSU (51)
RAdim1Status = 0;     // 1 on 0 off
RAdim2Status = 0;     // 1 on 0 off
RAdim1Level = 0;      // current % level
RAdim2Level = 0;      // current % level
RABTPair = 0;         // 1 yes 0 no  is bluetooth pairing active
RAfillProgress = 0;   // 1 yes 0 no  tank fill is currently operating Lower Nibble (1 or 0)
RAheaterBoost = 0;    // 1 = yes. 0 = no  Upper nibble (10000 or 000000)
RAsolState = 0;       // Which source is Solar RAcharging 0 = leisure, 1 = vehicle
RAsolOn = 0;          // 1 yes 0 no is solar currently RAcharging (A>100mA)

function RAread_status2_from_PSU(buffer) {
    if (debug == "on") {
        console.log("RAread_status2_from_PSU");
    }
    if ((buffer[RAloaded_data_pos0] < 0) || (buffer[RAloaded_data_pos0] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos0 value out of range :" + buffer[RAloaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos1] < 0) || (buffer[RAloaded_data_pos1] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos1 value out of range :" + buffer[RAloaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos2] < 0) || (buffer[RAloaded_data_pos2] > 100)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos2 value out of range :" + buffer[RAloaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos3] < 0) || (buffer[RAloaded_data_pos3] > 100)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos3 value out of range :" + buffer[RAloaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos4] != 100)) {
        if ((buffer[RAloaded_data_pos4] < 0) || (buffer[RAloaded_data_pos4] > 1)) {
            if (debug == "on") {
                console.log("Error RAloaded_data_pos4 value out of range :" + buffer[RAloaded_data_pos4]);
            }
            return false;
        }
    }

    if ((buffer[RAloaded_data_pos5] != 0) && (buffer[RAloaded_data_pos5] != 1) && (buffer[RAloaded_data_pos5] != 16) && (buffer[RAloaded_data_pos5] != 17)) {
        if (debug == "on") {
            var tempLoadedPos = buffer[RAloaded_data_pos5];
            console.log("Error RAloaded_data_pos5 value out of range :" + tempLoadedPos);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos6] < 0) || (buffer[RAloaded_data_pos6] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos6 value out of range :" + buffer[RAloaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos7] < 0) || (buffer[RAloaded_data_pos7] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos7 value out of range :" + buffer[RAloaded_data_pos7]);
        }
        return false;
    }
    if (RAtransmitStatus != RAupdateOverride) {
        RAdim1Status = buffer[RAloaded_data_pos0];
        RAdim2Status = buffer[RAloaded_data_pos1];
        RAdim1Level = buffer[RAloaded_data_pos2];
        RAdim2Level = buffer[RAloaded_data_pos3];
        RABTPair = buffer[RAloaded_data_pos4];

        if (buffer[RAloaded_data_pos5] == 0) {
            // what shall i do ?
            RAfillProgress = 0;
            RAheaterBoost = 0;
        }
        else if (buffer[RAloaded_data_pos5] == 1) {
            RAfillProgress = 1;
            RAheaterBoost = 0;
        }
        else if (buffer[RAloaded_data_pos5] == 16) {
            RAfillProgress = 0;
            RAheaterBoost = 1;
            //console.log("Wahey its correct !!")
        }
        else if (buffer[RAloaded_data_pos5] == 17) {
            RAfillProgress = 1;
            RAheaterBoost = 1;
        };

        RAsolState = buffer[RAloaded_data_pos6];
        RAsolOn = buffer[RAloaded_data_pos7];
    }
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Warning 1 from PSU (90)
RAWFrost = 0;      // Frost warning active 0 = off, 1 = less <0 deg C with water in RAtanks
RAWVBatt = 0;         // Vehicle Voltage warning 0 = off,1=(<11.3), 2=(<10.9), 3=(>15.4)
RAWLBatt = 0;         // Leisure Voltage warning 0 = off, 1 =(<11.3), 2 =(<10.9), 3=(>15.4)
RAWFWL = 0;           // Fresh Level Warning 0 = off, 1= < 25%
RAWWWL = 0;           // Waste Level Warning 0 = off, 1 = 100%
RAWS1 = 0;            // Step warning buzzer 1 = step not in, engine running
RAWS2 = 0;            // RAmains warning buzzer 1  RAmains on, engine running

function RAread_warnings1_from_PSU(buffer) {
    if (debug == "on") {
        console.log("RAread_warnings1_from_PSU");
    }
    if ((buffer[RAloaded_data_pos0] < 0) || (buffer[RAloaded_data_pos0] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos0 value out of range :" + buffer[RAloaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos1] < 0) || (buffer[RAloaded_data_pos1] > 3)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos1 value out of range :" + buffer[RAloaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos2] < 0) || (buffer[RAloaded_data_pos2] > 3)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos2 value out of range :" + buffer[RAloaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos3] < 0) || (buffer[RAloaded_data_pos3] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos3 value out of range :" + buffer[RAloaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos4] < 0) || (buffer[RAloaded_data_pos4] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos4 value out of range :" + buffer[RAloaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos5] < 0) || (buffer[RAloaded_data_pos5] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos5 value out of range :" + buffer[RAloaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos6] < 0) || (buffer[RAloaded_data_pos6] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos6 value out of range :" + buffer[RAloaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos7] < 0) || (buffer[RAloaded_data_pos7] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos7 value out of range :" + buffer[RAloaded_data_pos7]);
        }
        return false;
    }
    if (RAtransmitStatus != RAupdateOverride) {
        RAWFrost = buffer[RAloaded_data_pos0];
        RAWVBatt = buffer[RAloaded_data_pos1];
        RAWLBatt = buffer[RAloaded_data_pos2];
        RAWFWL = buffer[RAloaded_data_pos3];
        RAWWWL = buffer[RAloaded_data_pos4];
        RAWS1 = buffer[RAloaded_data_pos5];
        RAWS2 = buffer[RAloaded_data_pos6];
    }
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Warning 2 from PSU (91)
RACPSerial = 0;      // Control Pnael Software Version (only updated on Bulk Data Request).
RAAhFlags = 0;        // Whale air heater status flags
RAAhMainsPresent = 0; // Whale air heater mains present
RAAhFlamePresent = 0; // Whale air heater gas present
RAWhFlags = 0;        // Whale water heater status flags
RAWhMainsPresent = 0; // Whale water heater Mains Present
RAWhFlamePresent = 0; // Whale water heater Gas Present
RAHeatingNow = 0;     // Current heating state - 4 to 30 - 4 = off then 5-30 = temp
RAHotWaterNow = 0;    // Current hot water state - based on Alde/Truma/Whale Setting
RAHeatingError = 0;   // Whale heating error reporting, 0 = ok then 1-15 error
RAHotWaterError = 0;  // Whale water error reporting, 0 = ok then 1-15 error

function RAread_warnings2_from_PSU(buffer) {
    if (debug == "on") {
        console.log("RAread_warnings2_from_PSU");
    }
    if ((buffer[RAloaded_data_pos0] < 0) || (buffer[RAloaded_data_pos0] > 100)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos0 value out of range :" + buffer[RAloaded_data_pos0]);
        }
        return false;
    }
    //if ((buffer[loaded_data_pos1] < 0) || (buffer[loaded_data_pos1] > 3)) {
    //    if (debug == "on") {
    //        console.log("Error loaded_data_pos1 value out of range :" + buffer[loaded_data_pos1]);
    //    }
    //    return false;
    //}
    if ((buffer[RAloaded_data_pos2] < 0) || (buffer[RAloaded_data_pos2] > 255)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos2 value out of range :" + buffer[RAloaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos3] < 0) || (buffer[RAloaded_data_pos3] > 255)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos3 value out of range :" + buffer[RAloaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos4] < 0) || (buffer[RAloaded_data_pos4] > 30)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos4 value out of range :" + buffer[RAloaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos5] < 0) || (buffer[RAloaded_data_pos5] > 2)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos5 value out of range :" + buffer[RAloaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos6] < 0) || (buffer[RAloaded_data_pos6] > 15)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos6 value out of range :" + buffer[RAloaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos7] < 0) || (buffer[RAloaded_data_pos7] > 15)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos7 value out of range :" + buffer[RAloaded_data_pos7]);
        }
        return false;
    }

    if (RAtransmitStatus != RAupdateOverride) {
        RACPSerial = buffer[RAloaded_data_pos0];

        RAWhFlags = buffer[RAloaded_data_pos2];
        RAWhMainsPresent = RAWhFlags & 1;
        RAWhFlamePresent = RAWhFlags >> 1;
        RAWhFlamePresent &= 1;

        RAAhFlags = buffer[RAloaded_data_pos3];
        RAAhMainsPresent = RAAhFlags & 1;
        RAAhFlamePresent = RAAhFlags >> 1;
        RAAhFlamePresent &= 1;

        RAHeatingNow = buffer[RAloaded_data_pos4];
        RAHotWaterNow = buffer[RAloaded_data_pos5];
        RAHeatingError = buffer[RAloaded_data_pos6];
        RAHotWaterError = buffer[RAloaded_data_pos7];
    }
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Levels 2 from PSU (131)
RAFWaterL = 0;        // Fresh water level 0-100%
RAWWaterL = 0;        // Waste water level 0-100%
ExtTL = 0;          // External Temperature Low Byte (change values to use Truma Kelvin Method)
ExtTH = 0;          // External Temperature High Byte (change values to use Truma Kelvin Method)
IntTL = 0;          // Internal Temperature Low Byte (change values to use Truma Kelvin Method)
IntTH = 0;          // Internal Temperature High Byte (change values to use Truma Kelvin Method)
RAPSUSerial = 101;    // PSU Software Number - Sent to Control Panel i.e. 101
RAExtTemperature = 0;
RAIntTemperature = 0;
RAACLimit = 4;        // AC Limit setting returned from PSU
// Below are test variables used to check temperatures before we write them to the real variables.
testExtTL = 0;          // External Temperature Low Byte (change values to use Truma Kelvin Method)
testExtTH = 0;          // External Temperature High Byte (change values to use Truma Kelvin Method)
testIntTL = 0;          // Internal Temperature Low Byte (change values to use Truma Kelvin Method)
testIntTH = 0;          // Internal Temperature High Byte (change values to use Truma Kelvin Method)
testRAExtTemperature = 0;
testRAIntTemperature = 0;

function RAread_levels2_from_PSU(buffer) {
    if (debug == "on") {
        console.log("RAread_levels2_from_PSU");
    }
    // Perform test on temperatures before loading values into real variables.
    testExtTL = buffer[RAloaded_data_pos2];
    testExtTH = buffer[RAloaded_data_pos3];
    testRAExtTemperature = testExtTL;
    testRAExtTemperature = testRAExtTemperature | (testExtTH << 8);
    testRAExtTemperature = (testRAExtTemperature - 2730) / 10;
    testIntTL = buffer[RAloaded_data_pos4];
    testIntTH = buffer[RAloaded_data_pos5];
    testRAIntTemperature = testIntTL;
    testRAIntTemperature = testRAIntTemperature | (testIntTH << 8);
    testRAIntTemperature = (testRAIntTemperature - 2730) / 10;
    if ((buffer[RAloaded_data_pos0] < 0) || (buffer[RAloaded_data_pos0] > 100)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos0 value out of range :" + buffer[RAloaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos1] < 0) || (buffer[RAloaded_data_pos1] > 100)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos1 value out of range :" + buffer[RAloaded_data_pos1]);
        }
        return false;
    }
    if ((testRAExtTemperature < -50) || (testRAExtTemperature > 100)) {
        if (debug == "on") {
            console.log("Error External Temperature value out of range :" + testRAExtTemperature);
        }
        return false;
    }
    if ((testRAIntTemperature < -50) || (testRAIntTemperature > 100)) {
        if (debug == "on") {
            console.log("Error Internal Temperature value out of range :" + testRAIntTemperature);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos6] < 0) || (buffer[RAloaded_data_pos6] > 100)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos6 value out of range :" + buffer[RAloaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos7] < 0) || (buffer[RAloaded_data_pos7] > 16)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos7 value out of range :" + buffer[RAloaded_data_pos7]);
        }
        return false;
    }
    if (RAtransmitStatus != RAupdateOverride) {
        RAFWaterL = buffer[RAloaded_data_pos0];
        RAWWaterL = buffer[RAloaded_data_pos1];
        ExtTL = buffer[RAloaded_data_pos2];
        ExtTH = buffer[RAloaded_data_pos3];
        RAExtTemperature = ExtTL;
        RAExtTemperature = RAExtTemperature | (ExtTH << 8);
        RAExtTemperature = (RAExtTemperature - 2730) / 10;
        IntTL = buffer[RAloaded_data_pos4];
        IntTH = buffer[RAloaded_data_pos5];
        RAIntTemperature = IntTL;
        RAIntTemperature = RAIntTemperature | (IntTH << 8);
        RAIntTemperature = (RAIntTemperature - 2730) / 10;
        RAPSUSerial = buffer[RAloaded_data_pos6];
        RAACLimit = buffer[RAloaded_data_pos7];
    }
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Levels 3 from PSU (132)
RAVBattV = 0;         // Vehicle voltage (132 = 13.2v)
RALBattV = 0;         // Leisure voltage (132 = 13.2v)
RAbattAmp = 0;        // Current reading (21 = 2.1A)
RAbattAState = 0;     // 0 = disRAcharging, 1 = RAcharging
RAsolAmp = 0;         // Current reading (21 = 2.1A)
RAACAmps = 0;         // Current reading (21 = 2.1A) - RAmains Supply
RAhumidity = 0;       // RAhumidity 0 - 100 % scale
RAentrylight= 0;     //  0 = off 1 = on

function RAread_levels3_from_PSU(buffer) {
    if (debug == "on") {
        console.log("RAread_levels3_from_PSU");
    }
    if ((buffer[RAloaded_data_pos0] < 0) || (buffer[RAloaded_data_pos0] > 350)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos0 value out of range :" + buffer[RAloaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos1] < 0) || (buffer[RAloaded_data_pos1] > 350)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos1 value out of range :" + buffer[RAloaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos2] < 0) || (buffer[RAloaded_data_pos2] > 400)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos2 value out of range :" + buffer[RAloaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos3] < 0) || (buffer[RAloaded_data_pos3] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos3 value out of range :" + buffer[RAloaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos4] < 0) || (buffer[RAloaded_data_pos4] > 400)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos4 value out of range :" + buffer[RAloaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos5] < 0) || (buffer[RAloaded_data_pos5] > 400)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos5 value out of range :" + buffer[RAloaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos6] < 0) || (buffer[RAloaded_data_pos6] > 100)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos6 value out of range :" + buffer[RAloaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos7] < 0) || (buffer[RAloaded_data_pos7] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos7 value out of range :" + buffer[RAloaded_data_pos7]);
        }
        return false;
    }
    if (RAtransmitStatus != RAupdateOverride) {
        RAVBattV = buffer[RAloaded_data_pos0] / 10; // divide reading by 10 to get two decimal places
        RALBattV = buffer[RAloaded_data_pos1] / 10;  // divide reading by 10 to get two decimal places
        RAbattAmp = buffer[RAloaded_data_pos2] / 10; // divide reading by 10 to get two decimal places
        RAbattAState = buffer[RAloaded_data_pos3]; // 0 or 1 setting decides if RAbattAmp is positive or negative drain on battery
        RAsolAmp = buffer[RAloaded_data_pos4] / 10; // divide reading by 10 to get two decimal places
        RAACAmps = buffer[RAloaded_data_pos5] / 10; // divide reading by 10 to get two decimal places
        RAhumidity = buffer[RAloaded_data_pos6];
        RAentrylight= buffer[RAloaded_data_pos7];
    }
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Current Options/ Settings 1 from PSU (134) - Not app Controlled
RAstepAuto = 0;           // Step automation Setting 0=none,1=lock,2=unlock,3=both
RAstepTime = 0;           // Step run time (approx 20th second), 0-50 (default is 30)
RAawnLightAutomation = 0; // Select Awning light automation, 0 =none,1=lock,2=unlock,3=both
RAawnTime = 0;            // Awning light time 0-60 seconds  0 to 150s 
RAsolarTo = 0;            // Solar charge to, 0=leisure, 1=vehicle, 2=smart
RAcharging = 0;           // RAcharging mode 0=normal, 1=smart
RAledPwm = 0;             // LED PWM (low,normal,high) 0=low,1=normal,2=high
RAvehicleType = 0;        // Vehicle type setting 0=CV001 (Caravan), 1 = MH001 (Motorhome), 2 = unknown type no data loaded.

function RAread_options1_from_PSU(buffer) {
    if (debug == "on") {
        console.log("RAread_options1_from_PSU");
    }
    if ((buffer[RAloaded_data_pos0] < 0) || (buffer[RAloaded_data_pos0] > 3)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos0 value out of range :" + buffer[RAloaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos1] < 20) || (buffer[RAloaded_data_pos1] > 120)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos1 value out of range :" + buffer[RAloaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos2] < 0) || (buffer[RAloaded_data_pos2] > 3)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos2 value out of range :" + buffer[RAloaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos3] < 0) || (buffer[RAloaded_data_pos3] > 150)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos3 value out of range :" + buffer[RAloaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos4] < 0) || (buffer[RAloaded_data_pos4] > 2)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos4 value out of range :" + buffer[RAloaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos5] < 0) || (buffer[RAloaded_data_pos5] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos5 value out of range :" + buffer[RAloaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos6] < 0) || (buffer[RAloaded_data_pos6] > 2)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos6 value out of range :" + buffer[RAloaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos7] < 0) || (buffer[RAloaded_data_pos7] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos7 value out of range :" + buffer[RAloaded_data_pos7]);
        }
        return false;
    }
    if (RAtransmitStatus != RAupdateOverride) {
        RAstepAuto = buffer[RAloaded_data_pos0];
        RAstepTime = buffer[RAloaded_data_pos1];
        RAawnLightAutomation = buffer[RAloaded_data_pos2];
        RAawnTime = buffer[RAloaded_data_pos3];
        RAsolarTo = buffer[RAloaded_data_pos4];
        RAcharging = buffer[RAloaded_data_pos5];
        RAledPwm = buffer[RAloaded_data_pos6];
        RAvehicleType = buffer[RAloaded_data_pos7];
    }
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

function RACancelTransmit() {
    RAconfirmType = 0;
    RAtransmitStatus = 0;
    RArefreshpages();
    RArestartTimers();
    RAhidedelaytimer("tracking");
};

function RAwrite_options1_from_PSU(AssetID, MessageType) {
    RAsendBuffer[0] = BT_CMD_RET;
    RAsendBuffer[1] = DUMMY;
    RAsendBuffer[2] = change_options_settings1;
    RAsendBuffer[3] = change_options_settings1 >> 8;
    RAsendBuffer[4] = RAstepAuto;
    RAsendBuffer[5] = RAstepTime;
    RAsendBuffer[6] = RAawnLightAutomation;
    RAsendBuffer[7] = RAawnTime;
    RAsendBuffer[8] = RAsolarTo;
    RAsendBuffer[9] = RAcharging;
    RAsendBuffer[10] = RAledPwm;
    RAsendBuffer[11] = RAvehicleType;
    for (i = 12; i < MESSAGE_LENGTH ; i++) {
        RAsendBuffer[i] = DUMMY;
    }
    RAwrite_to_CAN_CP_update(AssetID, MessageType);
};

// Current Options/ Settings 2 from PSU (135)
RAkeyBeep = 0;        // 0=off 1 = on -- Key beep on/off
RAbackLightTime = 0;  // 0=permanent, 0-200seconds Backlight on time
RAWAlarm = 0;         // 0=off 1 = on - water level alarms on/off
RALEDDim = 0;         // 0=permanent, 0-200seconds CP LED dim out time
RATHeaters = 0;        // Motorhome Tank Heaters fitted 0 = no, 1 = yes.
RAtrigMode = 0;       // 0=Alarm, 1 = engine = Tracker trigger mode
RAheatingMode = 0;    // Heating mode 0=manual, 1 = Timer, 2 = Remote
RAtanks = 0;          // 0=none,1=fresh,2=waste,3=both RAtanks Enabled

function RAread_options2_from_PSU(buffer) {
    if (debug == "on") {
        console.log("RAread_options2_from_PSU");
    }
    if ((buffer[RAloaded_data_pos0] < 0) || (buffer[RAloaded_data_pos0] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos0 value out of range :" + buffer[RAloaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos1] < 0) || (buffer[RAloaded_data_pos1] > 200)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos1 value out of range :" + buffer[RAloaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos2] < 0) || (buffer[RAloaded_data_pos2] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos2 value out of range :" + buffer[RAloaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos3] < 0) || (buffer[RAloaded_data_pos3] > 200)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos3 value out of range :" + buffer[RAloaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos4] < 0) || (buffer[RAloaded_data_pos4] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos4 value out of range :" + buffer[RAloaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos5] < 0) || (buffer[RAloaded_data_pos5] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos5 value out of range :" + buffer[RAloaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos6] < 0) || (buffer[RAloaded_data_pos6] > 2)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos6 value out of range :" + buffer[RAloaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos7] < 0) || (buffer[RAloaded_data_pos7] > 3)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos7 value out of range :" + buffer[RAloaded_data_pos7]);
        }
        return false;
    }
    if (RAtransmitStatus != RAupdateOverride) {
        RAkeyBeep = buffer[RAloaded_data_pos0];
        RAbackLightTime = buffer[RAloaded_data_pos1];
        RAWAlarm = buffer[RAloaded_data_pos2];
        RALEDDim = buffer[RAloaded_data_pos3];
        RATHeaters = buffer[RAloaded_data_pos4];
        RAtrigMode = buffer[RAloaded_data_pos5];
        RAheatingMode = buffer[RAloaded_data_pos6];
        RAtanks = buffer[RAloaded_data_pos7];
    }
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

function RAwrite_options2_from_PSU(AssetID, MessageType) {
    RAsendBuffer[0] = BT_CMD_RET;
    RAsendBuffer[1] = DUMMY;
    RAsendBuffer[2] = change_options_settings2;
    RAsendBuffer[3] = change_options_settings2 >> 8;
    RAsendBuffer[4] = RAkeyBeep;
    RAsendBuffer[5] = RAbackLightTime;
    RAsendBuffer[6] = RAWAlarm;
    RAsendBuffer[7] = RALEDDim;
    RAsendBuffer[8] = RATHeaters;
    RAsendBuffer[9] = RAtrigMode;
    RAsendBuffer[10] = RAheatingMode;
    RAsendBuffer[11] = RAtanks;
    for (i = 12; i < MESSAGE_LENGTH ; i++) {
        RAsendBuffer[i] = DUMMY;
    }
    RAwrite_to_CAN_CP_update(AssetID, MessageType);
};

// Current Options/ Settings 3 from PSU (133)
RAElectric= 0;       // 0=off, 1=1KW, 2=2KW, 3=3KW
RAGas= 0;            // 0=off, 1=on (Use Gas)
RAHeat= 0;           // 0 = none,1 = Alde, 2 = Truma1
RACool= 0;           // 0 = none, 1 = Truma2, 2 = Truma3
RAFridge= 0;         // 0 = none, 1 = Dometic, 2 = Thetford 
RAATC= 0;            // 0 = none, 1 =Al-Ko1, 2 = Al-Ko2
RAEnroute= 0;           // 0 = none
RAMod1= 0;           // 0 = none

function RAread_options3_from_PSU(buffer) {
    if (debug == "on") {
        console.log("RAread_options3_from_PSU");
    }
    if ((buffer[RAloaded_data_pos0] < 0) || (buffer[RAloaded_data_pos0] > 5)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos0 value out of range :" + buffer[RAloaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos1] < 0) || (buffer[RAloaded_data_pos1] > 5)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos1 value out of range :" + buffer[RAloaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos2] < 0) || (buffer[RAloaded_data_pos2] > 3)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos2 value out of range :" + buffer[RAloaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos3] < 0) || (buffer[RAloaded_data_pos3] > 2)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos3 value out of range :" + buffer[RAloaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos4] < 0) || (buffer[RAloaded_data_pos4] > 2)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos4 value out of range :" + buffer[RAloaded_data_pos4]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos5] < 0) || (buffer[RAloaded_data_pos5] > 2)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos5 value out of range :" + buffer[RAloaded_data_pos5]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos6] < 0) || (buffer[RAloaded_data_pos6] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos6 value out of range :" + buffer[RAloaded_data_pos6]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos7] < 0) || (buffer[RAloaded_data_pos7] > 1)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos7 value out of range :" + buffer[RAloaded_data_pos7]);
        }
        return false;
    }
    if (RAtransmitStatus != RAupdateOverride) {
        RAElectric= buffer[RAloaded_data_pos0];
        RAGas= buffer[RAloaded_data_pos1];
        RAHeat= buffer[RAloaded_data_pos2];
        RACool= buffer[RAloaded_data_pos3];
        RAFridge= buffer[RAloaded_data_pos4];
        RAATC= buffer[RAloaded_data_pos5];
        RAEnroute= buffer[RAloaded_data_pos6];
        RAMod1= buffer[RAloaded_data_pos7];

    }
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

function RAwrite_options3_from_PSU(AssetID, MessageType) {
    RAsendBuffer[0] = BT_CMD_RET;
    RAsendBuffer[1] = DUMMY;
    RAsendBuffer[2] = change_options_settings3;
    RAsendBuffer[3] = change_options_settings3 >> 8;
    RAsendBuffer[4] = RAElectric;
    RAsendBuffer[5] = RAGas;
    RAsendBuffer[6] = RAHeat;
    RAsendBuffer[7] = RACool;
    RAsendBuffer[8] = RAFridge;
    RAsendBuffer[9] = RAATC;
    RAsendBuffer[10] = RAEnroute;
    RAsendBuffer[11] = RAMod1;
    for (i = 12; i < MESSAGE_LENGTH ; i++) {
        RAsendBuffer[i] = DUMMY;
    }
    RAwrite_to_CAN_CP_update(AssetID, MessageType);
};

// Current Heating System on Times from PSU (136)
RAtimesDay = 0;       // 0 = All week, 1 = monday
RAtime1 = 0;     // 15 min steps, 95 = 11:45
RAtime2 = 0;     // 15 min steps, 95 = 11:45
RAtime3 = 0;     // 15 min steps, 95 = 11:45     
RAtime4 = 0;     // 15 min steps, 95 = 11:45

function RAread_heating_times_from_PSU(buffer) {
    if (debug == "on") {
        console.log("RAread_heating_times_from_PSU");
    }
    if ((buffer[RAloaded_data_pos0] < 0) || (buffer[RAloaded_data_pos0] > 8)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos0 value out of range :" + buffer[RAloaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos1] < 0) || (buffer[RAloaded_data_pos1] > 95)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos1 value out of range :" + buffer[RAloaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos2] < 0) || (buffer[RAloaded_data_pos2] > 95)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos2 value out of range :" + buffer[RAloaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos3] < 0) || (buffer[RAloaded_data_pos3] > 95)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos3 value out of range :" + buffer[RAloaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos4] < 0) || (buffer[RAloaded_data_pos4] > 95)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos4 value out of range :" + buffer[RAloaded_data_pos4]);
        }
        return false;
    }
 
    RAtimesDay = buffer[RAloaded_data_pos0];
    RAfindDay(RAtimesDay);
    RAtime1 = buffer[RAloaded_data_pos1];
    RAloadTime(RAtime1);
    $("#" + RAloaded_day + "_timer #hour_timer_1").val(RAloaded_hours);
    $("#" + RAloaded_day + "_timer #min_timer_1").val(RAloaded_mins);
    RAtime2 = buffer[RAloaded_data_pos2];
    RAloadTime(RAtime2);
    $("#" + RAloaded_day + "_timer #hour_timer_2").val(RAloaded_hours);
    $("#" + RAloaded_day + "_timer #min_timer_2").val(RAloaded_mins);
    RAtime3 = buffer[RAloaded_data_pos3];
    RAloadTime(RAtime3);
    $("#" + RAloaded_day + "_timer #hour_timer_3").val(RAloaded_hours);
    $("#" + RAloaded_day + "_timer #min_timer_3").val(RAloaded_mins);
    RAtime4 = buffer[RAloaded_data_pos4];
    RAloadTime(RAtime4);
    $("#" + RAloaded_day + "_timer #hour_timer_4").val(RAloaded_hours);
    $("#" + RAloaded_day + "_timer #min_timer_4").val(RAloaded_mins);
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

// Current Heating System Target Room Temperature from PSU (137)
RAheatDay = 0;    // 0 = All week, 1 = monday
RAheat1 = 0;      // 0 = off, 1-35deg C
RAheat2 = 0;      // 0 = off, 1-35deg C
RAheat3 = 0;      // 0 = off, 1-35deg C
RAheat4 = 0;      // 0 = off, 1-35deg C

function RAread_heating_room_temperature_from_PSU(buffer) {
    if (debug == "on") {
        console.log("RAread_heating_room_temperature_from_PSU");
    }
    if ((buffer[RAloaded_data_pos0] < 0) || (buffer[RAloaded_data_pos0] > 8)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos0 value out of range :" + buffer[RAloaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos1] < 4) || (buffer[RAloaded_data_pos1] > 30)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos1 value out of range :" + buffer[RAloaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos2] < 4) || (buffer[RAloaded_data_pos2] > 30)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos2 value out of range :" + buffer[RAloaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos3] < 4) || (buffer[RAloaded_data_pos3] > 30)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos3 value out of range :" + buffer[RAloaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos4] < 4) || (buffer[RAloaded_data_pos4] > 30)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos4 value out of range :" + buffer[RAloaded_data_pos4]);
        }
        return false;
    }
    // Below code not required yet as we only user 4 RAHeatswitches currently
    /*   if ((buffer[RAloaded_data_pos5] < 4) || (buffer[RAloaded_data_pos5] > 30)) {
           if (debug == "on") {
               console.log("Error RAloaded_data_pos5 value out of range :" + buffer[RAloaded_data_pos5]);
           }
           return false;
       }
       if ((buffer[RAloaded_data_pos6] < 4) || (buffer[RAloaded_data_pos6] > 30)) {
           if (debug == "on") {
               console.log("Error RAloaded_data_pos6 value out of range :" + buffer[RAloaded_data_pos6]);
           }
           return false;
       }
       if ((buffer[RAloaded_data_pos7] < 4) || (buffer[RAloaded_data_pos7] > 30)) {
           if (debug == "on") {
               console.log("Error RAloaded_data_pos7 value out of range :" + buffer[RAloaded_data_pos7]);
           }
           return false;
       }
       */
    RAheatDay = buffer[RAloaded_data_pos0];
    RAfindDay(RAheatDay);
    RAheat1 = buffer[RAloaded_data_pos1];
    $("#" + RAloaded_day + "_timer #temp_range_1").val(RAheat1);
    RAheat2 = buffer[RAloaded_data_pos2];
    $("#" + RAloaded_day + "_timer #temp_range_2").val(RAheat2);
    RAheat3 = buffer[RAloaded_data_pos3];
    $("#" + RAloaded_day + "_timer #temp_range_3").val(RAheat3);
    RAheat4 = buffer[RAloaded_data_pos4];
    $("#" + RAloaded_day + "_timer #temp_range_4").val(RAheat4);
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

function RAwrite_heating_room_temperature_from_PSU(AssetID, RAmessageType) {
    // This function is Hard Coded and only used to turn off Truma Heater Function.
    RAsendBuffer[0] = BT_CMD_RET;
    RAsendBuffer[1] = DUMMY;
    RAsendBuffer[2] = change_current_heating_target_room_temp;
    RAsendBuffer[3] = change_current_heating_target_room_temp >> 8;
    RAsendBuffer[4] = 0;
    RAsendBuffer[5] = 4;
    RAsendBuffer[6] = 4;
    RAsendBuffer[7] = 4;
    RAsendBuffer[8] = 4;
    RAsendBuffer[9] = 0;
    RAsendBuffer[10] = 0;
    RAsendBuffer[11] = 0;
    for (i = 12; i < MESSAGE_LENGTH ; i++) {
        RAsendBuffer[i] = DUMMY;
    }
    RAwrite_to_CAN_CP_update(AssetID, RAmessageType);
}; 

// Current Heating System Target Water Temperature from PSU (138)
RAwaterDay = 0;   // 0 = All week, 1 = monday
RAwater1 = 0;     // 0 = off, 1=40, 2 =60, 3=boost
RAwater2 = 0;     // 0 = off, 1=40, 2 =60, 3=boost
RAwater3 = 0;     // 0 = off, 1=40, 2 =60, 3=boost
RAwater4 = 0;     // 0 = off, 1=40, 2 =60, 3=boost

function RAread_heating_water_temperature_from_PSU(buffer) {
    if (debug == "on") {
        console.log("RAread_heating_water_temperature_from_PSU");
    }
    if ((buffer[RAloaded_data_pos0] < 0) || (buffer[RAloaded_data_pos0] > 8)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos0 value out of range :" + buffer[RAloaded_data_pos0]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos1] < 0) || (buffer[RAloaded_data_pos1] > 3)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos1 value out of range :" + buffer[RAloaded_data_pos1]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos2] < 0) || (buffer[RAloaded_data_pos2] > 3)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos2 value out of range :" + buffer[RAloaded_data_pos2]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos3] < 0) || (buffer[RAloaded_data_pos3] > 3)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos3 value out of range :" + buffer[RAloaded_data_pos3]);
        }
        return false;
    }
    if ((buffer[RAloaded_data_pos4] < 0) || (buffer[RAloaded_data_pos4] > 3)) {
        if (debug == "on") {
            console.log("Error RAloaded_data_pos4 value out of range :" + buffer[RAloaded_data_pos4]);
        }
        return false;
    }
    // Below code not required yet as we only user 4 RAHeatswitches currently
    /*   if ((buffer[RAloaded_data_pos5] < 0) || (buffer[RAloaded_data_pos5] > 3)) {
           if (debug == "on") {
               console.log("Error RAloaded_data_pos5 value out of range :" + buffer[RAloaded_data_pos5]);
           }
           return false;
       }
       if ((buffer[RAloaded_data_pos6] < 0) || (buffer[RAloaded_data_pos6] > 3)) {
           if (debug == "on") {
               console.log("Error RAloaded_data_pos6 value out of range :" + buffer[RAloaded_data_pos6]);
           }
           return false;
       }
       if ((buffer[RAloaded_data_pos7] < 0) || (buffer[RAloaded_data_pos7] > 3)) {
           if (debug == "on") {
               console.log("Error RAloaded_data_pos7 value out of range :" + buffer[RAloaded_data_pos7]);
           }
           return false;
       }
       */
    RAwaterDay = buffer[RAloaded_data_pos0];
    RAfindDay(RAwaterDay);
    RAwater1 = buffer[RAloaded_data_pos1];
    $("#" + RAloaded_day + "_timer #water_timer_1").val(RAwater1);
    RAwater2 = buffer[RAloaded_data_pos2];
    $("#" + RAloaded_day + "_timer #water_timer_2").val(RAwater2);
    RAwater3 = buffer[RAloaded_data_pos3];
    $("#" + RAloaded_day + "_timer #water_timer_3").val(RAwater3);
    RAwater4 = buffer[RAloaded_data_pos4];
    $("#" + RAloaded_day + "_timer #water_timer_4").val(RAwater4);
    refresh_heat_timers();

    $.mobile.loading("hide");
    $("#heating").removeClass('ui-disabled');
    buffer = null; // Clear Buffer for DEBUG testing to see if it stops slow down 09/09/15
};

function RAwrite_heating_water_temperature_from_PSU(AssetID, RAmessageType) {
    // This function is Hard Coded and only used to turn off Truma Heater Function.
    RAsendBuffer[0] = BT_CMD_RET;
    RAsendBuffer[1] = DUMMY;
    RAsendBuffer[2] = change_current_heating_target_water_temp;
    RAsendBuffer[3] = change_current_heating_target_water_temp >> 8;
    RAsendBuffer[4] = 0;
    RAsendBuffer[5] = 0;
    RAsendBuffer[6] = 0;
    RAsendBuffer[7] = 0;
    RAsendBuffer[8] = 0;
    RAsendBuffer[9] = 0;
    RAsendBuffer[10] = 0;
    RAsendBuffer[11] = 0;
    for (i = 12; i < MESSAGE_LENGTH ; i++) {
        RAsendBuffer[i] = DUMMY;
    }
    RAwrite_to_CAN_CP_update(AssetID, RAmessageType);
}; 

function RAloadTime(data) {
    RAloaded_hours = (data) / 4;
    RAloaded_mins = (data) % 4;
    RAloaded_hours = Math.floor(RAloaded_hours);
    RAloaded_mins = RAloaded_mins * 15;
};

function RAfindDay(data) {
    switch (data) {
        case 0:
            RAloaded_day = "all";
            break;
        case 1:
            RAloaded_day = "mon";
            break;
        case 2:
            RAloaded_day = "tue";
            break;
        case 3:
            RAloaded_day = "wed";
            break;
        case 4:
            RAloaded_day = "thu";
            break;
        case 5:
            RAloaded_day = "fri";
            break;
        case 6:
            RAloaded_day = "sat";
            break;
        case 7:
            RAloaded_day = "sun";
            break;
        default:
            console.log("RAloaded_day is not correct");
            break;
    };
};




