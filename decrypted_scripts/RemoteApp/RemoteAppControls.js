var RemoteConnect = 0; // to help decide if we have connected previously to the unit.
// All Variables from App Bluetooth Communication settings
var loopcount = 0; // how many times the message has been run through.
var ReturnMessageLength = 77;

var RAtransmitStatus = 0;  // 0 = its ok to send some data, 99 = not connected.
var RAfailedTransmitCount = 0;       // Counter for failed bluetooth transmissions.
var RAwriteRAconfirmation = -5;      // Counter for Heating ID's
var RAupdateOverride = 100; // Stop auto update and allow button press command to proceed.
var RALiveUpdate = 0; // RALiveUpdate is app only variable for making RApower page update every second approx.

// end of Transmit Flags
var RAmemFlag1 = 0;   // memory register to remember ID value for transmition for failed attempts
var RAmemFlag2 = 0;   // memory register to remember message type value for transmition for failed attempts
var RAmemFlag3 = 0;   // memory register to remember message type value for transmition for failed attempts
var RAmemFlag4 = 0;   // memory register for loading heater ID tables commands, first command is 1
var RAmemFlag5 = 0;   // memory register for loading heater ID tables commands, 2nd command is day of week
var RAmemFlag6 = 0;   // memory register for loading heater ID tables commands, last command is id table.
var RABoostGas = 0;
var RABoostElectric = 0;

var RAGlobalDaynum = 0;       // Copy of DAYnum to carry value to new array.
var RAconfirmType = 0;        // type of acknowledgement

var RAconnectionStatus = "none"; // none, BLE or Internet
var RAfrostWarning = 0;    // Internet RAfrostWarning indicator.

// Device ID is required as a global variable to be usable through out BLE functions.
var deviceId;

var LONG_MESSAGE_LENGTH = 77;
var RAconfirmation = 67;
var RAsendBuffer = new Uint8Array(MESSAGE_LENGTH);
var RArecdBuffer = new Uint8Array();
var RAuriTrackers = 'https://swiftcommand.azurewebsites.net/api/RemoteAppOnlyAPI/ProcessCommand';

var RALastMessageTime;

// Normal get Can information call not to be used for requesting heating information
function RAGet_CAN_Information(assetID, ID) {
    RAmemFlag1 = assetID;
    RAmemFlag2 = ID;
    RAuriTrackers = 'https://swiftcommand.azurewebsites.net/api/RemoteAppOnlyAPI/ProcessCommand';
    RAtransmitStatus = transmitIDUpdate;

    // Construct Message
    RAsendBuffer[0] = BT_CMD_GET;
    RAsendBuffer[1] = DUMMY;
    RAsendBuffer[2] = ID;
    RAsendBuffer[3] = ID >> 8;
    for (var i = 4; i < MESSAGE_LENGTH ; i++) {
        RAsendBuffer[i] = DUMMY;
    }
    // Message Construction is different to App, do we require RAbytesToString here ?? check with Nick.
    var sTheMessage = RAbytesToString(RAsendBuffer);
    RAuriTrackers = RAuriTrackers + '/?theCommand=' + sTheMessage;
    RAtransmitTimer = window.setTimeout(function () { RAcleartransmitTimer(); }, RAtransmitTimerValue);
    RASendMessage(assetID);
};

function RAwrite_to_CAN_CP_switches(AssetID, toggleID, RAmessageType) {
    RAmemFlag1 = AssetID;
    RAmemFlag2 = toggleID;
    RAmemFlag3 = RAmessageType;

    RAuriTrackers = 'https://swiftcommand.azurewebsites.net/api/RemoteAppOnlyAPI/ProcessCommand';
    RAtransmitStatus = transmitID11SwitchPress;
    if (RAmessageType == 1) {
        RAconfirmType = 1; // After We send our command the system will send a cmd 107 to request PT1 to update its self.
    };
    if (RAmessageType == 2) {
        RAconfirmType = 2;  // Will send the command only, will not request update 107 to PT1 after the command.
    };
    if (RAmessageType == 3) {
        RAconfirmType = 3; // This is related to heating times and will request heating data (not required for Internet)
    };
    if (RAmessageType == 4) {
        RAconfirmType = 4; // This requests Can update from ID50, not required for Internet probably.
    };
    if (RAmessageType == 5) {
        RAconfirmType = 5; // For Heater Boost, after sending command to update RAHeatboost settings, then send command to turn on heater boost function.
        // This is required due to original Panel PSU Software did not read boost settings after cmd 108 was sent. Spotted 29/09/2015
        // This confirm type can be removed for future revisions once agreed with Sargent - DEBUG
    };
    if (RAmessageType == 6) {
        RAconfirmType = 6; // Requests bulk update and the id update from 173,174,175.
    };
    if (RAmessageType == 7) {
        RAconfirmType = 7; // Requests bulk update and then proceeds to decide if power is on or not and switches to what ever we choose.
    };
    if (RAmessageType == 8) {
        RAconfirmType = 8; // Requests bulk update for Remote Levels Page Only.
    };
    RAsendBuffer[0] = BT_CMD_RET;
    RAsendBuffer[1] = DUMMY;
    RAsendBuffer[2] = commands_or_data_to_PSU;
    RAsendBuffer[3] = commands_or_data_to_PSU >> 8;
    RAsendBuffer[4] = toggleID;
    RAsendBuffer[5] = RAPSUSerial;
    RAsendBuffer[6] = RAdim1Level;
    RAsendBuffer[7] = RAdim2Level;
    RAsendBuffer[8] = RAACLimit;
    RAsendBuffer[9] = RABoostHeat;
    RAsendBuffer[10] = RABoostWater;
    RAsendBuffer[11] = RABoostTime;

    for (var i = 12; i < MESSAGE_LENGTH ; i++) {
        RAsendBuffer[i] = DUMMY;
    }
    var sTheMessage = RAbytesToString(RAsendBuffer);
    RAuriTrackers = RAuriTrackers + '/?theCommand=' + sTheMessage;
    RAtransmitTimer = window.setTimeout(function () { RAcleartransmitTimer(); }, RAtransmitTimerValue);
    RASendMessage(AssetID);
};

function RAwrite_to_CAN_CP_update(AssetID, MessageType) {
    RAmemFlag1 = AssetID;
    RAmemFlag2 = MessageType;
    RAuriTrackers = 'https://swiftcommand.azurewebsites.net/api/RemoteAppOnlyAPI/ProcessCommand';
    RAtransmitStatus = transmitWriteToCanIDpdate;

    var sTheMessage = RAbytesToString(RAsendBuffer);
    RAuriTrackers = RAuriTrackers + '/?theCommand=' + sTheMessage;
    RAtransmitTimer = window.setTimeout(function () { RAcleartransmitTimer(); }, RAtransmitTimerValue);
    RAconfirmType = MessageType;
    RASendMessage(AssetID);
};

function RASendMessage(AssetID) {
    $.ajax({
        dataType: "json",
        url: RAuriTrackers,
        headers: { 'Authorization': 'Basic ' + btoa(UDlogin + ':' + UDpassword + ':' + AssetID) },
        timeout: 16000 //16 second timeout  or maybe 30 secs if debugging
    })
           .done(function (data) {
                   RAProcessReturnMessage(AssetID, data);
           })
       .fail(function (jqXHR, textStatus, err) {
           RAuriTrackers = 'https://swiftcommand.azurewebsites.net/api/RemoteAppOnlyAPI/ProcessCommand';
           RAcleartransmitTimer();
       });
}

function RAcleartransmitTimer() {
    // RAfailedTransmitCount = new counter for failed communication attempts to open new dialog window or something or other to introduce
    // RAtransmitStatus = new control for what type of message is being sent to identify which command should be re-requested.
    RAcloseTimers();
    RAfailedTransmitCount++;
    if (debug == "on") {
        alert("Failed Transmit number :" + RAfailedTransmitCount);
    };
        if (RAfailedTransmitCount < 4) {
            if (RAtransmitStatus == transmitIDUpdate) {
                RAGet_CAN_Information(RAmemFlag1, RAmemFlag2);
            }
            else if (RAtransmitStatus == transmitID11SwitchPress) {
                // Complete should remember IDtable number and RAmessageType and re-request same switch press.
                RAwrite_to_CAN_CP_switches(RAmemFlag1, RAmemFlag2, RAmemFlag3);
            }
            else if (RAtransmitStatus == transmitWriteToCanIDpdate) {
                // Update ID table with Data - works for all ID tables as Send Buffer is loaded by function prior to sending so repeating should work fine.
                RAwrite_to_CAN_CP_update(RAmemFlag1, RAmemFlag2);
            }
            else if (RAtransmitStatus == transmitWriteToCanHeatingUpdate) {
                // Re-send last heating write update
                RAwrite_to_CAN_heating(RAwriteRAconfirmation);
            }
            else if (RAtransmitStatus == transmitLoadHeatingTables) {
                // Re-try to load last heating table ID
                RAGet_CAN_Information_heating(RAmemFlag4, RAmemFlag5, RAmemFlag6);
            };
        }
        else if (RAfailedTransmitCount == 4) {
            navigator.notification.alert(
'There has been a problem creating a communication link with your vehicle.',  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);

            ClearRemoteAppButtonValues(); // Clear all Remote App button Status Values.
            RemoteConnect = 0; // Clear already connected flag to force re-sync of App

            RAfailedTransmitCount = 0; // reset failed transmit count and report full error to app and notify user failure to update data 
            // below is to clear all timers and cause pages to reset to be usable
            RAconfirmType = 0;
            RAtransmitStatus = 0;
            RArefreshpages();
            RArestartTimers();
            // Below section decides which page it requires to clear the timers on upon failure to load.
            activePage = $.mobile.activePage.attr('id')
            if (activePage == "RemoteLevels") {
                RAhidedelaytimer("RemoteLevels");
            }
            else
            {
               RAhidedelaytimer("tracking");  // Tracking page is only page to have sent us here so we need to call to remove block on keys.
            }

            RAmemFlag1 = "";
            RAmemFlag2 = "";
            RAmemFlag3 = "";
            RAmemFlag4 = "";
            RAmemFlag5 = "";
            RAmemFlag6 = "";
        }
};

function RAProcessReturnMessage(AssetID, data) {
    var RArecdBuffer = new Uint8Array(RAstringToBytes(data));
    loopcount = 0;

    if ((RArecdBuffer[0] == 0) || (RArecdBuffer[0] == 129)) {
        RAcleartransmitTimer();
        /*
                    navigator.notification.alert(
'There has been a problem creating a communication link with your vehicle.',  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);*/
                    return;
    }

    RALastMessageTime = new Date();
    RALastMessageTime = RALastMessageTime.setTime(RALastMessageTime.getTime() + 6 * 60 * 1000);
    for (var i = 0; i < (ReturnMessageLength-10); i+=8) {
        loopcount = i;
        RAloaded_data_pos0 = 5 +i; 
        RAloaded_data_pos1 = 6 + i;
        RAloaded_data_pos2 = 7 + i;
        RAloaded_data_pos3 = 8 + i;
        RAloaded_data_pos4 = 9 + i;
        RAloaded_data_pos5 = 10 + i;
        RAloaded_data_pos6 = 11 + i;
        RAloaded_data_pos7 = 12 + i;


        RArecdBuffer[0] = BT_CMD_RESPONSE;
        if (i == 0) {
            RArecdBuffer[1] = status1_from_PSU;
        } else
            if (i == 8) {
                RArecdBuffer[1] = status2_from_PSU;
            } else
                if (i == 16) {
                    RArecdBuffer[1] = Warnings1_from_PSU;
                } else
                    if (i == 24) {
                        RArecdBuffer[1] = Warnings2_from_PSU;
                    } else
                        if (i == 32) {
                            RArecdBuffer[1] = levels2_from_PSU;
                        } else
                            if (i == 40) {
                                RArecdBuffer[1] = levels3_from_PSU;
                            } else
                                if (i == 48) {
                                    RArecdBuffer[1] = current_options_settings3_from_PSU;
                                } else
                                    if (i == 56) {
                                        RArecdBuffer[1] = current_options_settings1_from_PSU;
                                    } else
                                        if (i == 64) {
                                            RArecdBuffer[1] = current_options_settings2_from_PSU;
                                        };
        RAonData(AssetID, RArecdBuffer);
    };
    // Check for transmit status and request next messages if required.
    if (RAconfirmType == 3) {
        RAconfirmType = 0;
        RAcommandRequestTimer = window.setTimeout(function () { RAGet_CAN_Information_heating(1, RAGlobalDaynum, current_heating_on_times_from_PSU) }, RAsleeptime);   // DEBUG to test so we can remove sleep timer.
    }
    else if (RAconfirmType == 1) {
        RAconfirmType = 0;
        RAtransmitStatus = transmitID11SwitchPress;
        RAwrite_to_CAN_CP_switches(AssetID, ID11pressSendBulkData, 2);
    }
    else if (RAconfirmType == 4) {  // Confirm type 4 is after a request for bulk update, the unit then requests the PT1 to update all of the ID Tables.
        RAconfirmType = 0;
        RAGet_CAN_Information(AssetID, status1_from_PSU);
    }
    else if (RAconfirmType == 5) { // For Heater Boost, after sending command to update RAHeatboost settings, then send command to turn on heater boost function.
        // This is required due to original Panel PSU Software did not read boost settings after cmd 108 was sent. Spotted 29/09/2015
        // This confirm type can be removed for future revisions once agreed with Sargent
        RAconfirmType = 0;
        RAwrite_to_CAN_CP_switches(AssetID, ID11pressHeatingBoostOnOff, 1); // 06/03/17 - We then ask for a bulk data update from the PSU to confirm heating is active. previously The boost ended here.
    }
    else if (RAconfirmType == 6) {  // Confirm type 6 is after a request for bulk update, the unit then requests the PT1 to update ID Tables from 173,174,175 only.
        RAconfirmType = 0;
        RAGet_CAN_Information(AssetID, current_options_settings1_from_PSU);
    }
    else if (RAconfirmType == 7) {  // Confirm type 7 is after a request for bulk update, the unit then decides if to turn power on or not.
        RemoteConnect = 1; // we have successfully connected to the unit and had our first update.
        if (RApower == 0) {
            RAwrite_to_CAN_CP_switches(AssetID, ID11pressPowerOnOff, 2);
        }
        else {
            RAconfirmType = 0;
            RAtransmitStatus = 0;
            RArefreshpages();
            RArestartTimers();
            RAhidedelaytimer("tracking");
        }
    }
    else if (RAconfirmType == 2) {
        RAconfirmType = 0;
        RAtransmitStatus = 0;
        RArefreshpages();
        RArestartTimers();
        RAhidedelaytimer("tracking");
    }
    else if (RAconfirmType == 8) { // Remote Levels page to clear Delay Timer on that page.
        RAconfirmType = 0;
        RAtransmitStatus = 0;
        RArefreshpages();
        RArestartTimers();
        RAhidedelaytimer("RemoteLevels");
    } else if (RAconfirmType == 9) { // Remote App Heater Boost, we have just set new power settings, next chain is to load Boost settings, before they are switched on with confirmtype 5.
        RAwrite_to_CAN_CP_switches(AssetID, ID11PressLevels, 5); // Update ID11 with new Boost values and then set up command 5 to perform next Switch press for ID 11 after confirmation.
    } else if (RAconfirmType == 10) { // Remote App Heater Boost, we have switched heater into Timed mode to allow boost to function.
        // During first type of Remote Boost we set Heating into Timer Mode, PT1 returns full CAN ID update and over rides,
        // Boostgas and BoostElectric settings, we need to set them again here at message 2 to ensure gas and electric settings updated.
        RAGas = RABoostGas;
        RAElectric = RABoostElectric;
        RAId173WriteSettings(9); // Second in a chain of commands to commence heating boost, option 9 will kick off confirmtype to fire off load boost settings which fires off confirmtype 5 to finally switch heating boost on. 
    } else if (RAconfirmType == 11) { //Truma only function, to switch off Heating settings. This is 2nd in two commands, first fired from button press sets All week heating target to off and this function sets all week water target to off.
        RAconfirmType = 0;
        RAwrite_heating_water_temperature_from_PSU(AssetID, 1);// 03=6/03/17 - We then ask for a bulk data update from the PSU to confirm heating is stopped. previously The stop ended here.
    };
};

function RAonData(AssetID,data) { // data received from SAR1
    window.clearTimeout(RAtransmitTimer);
    RAfailedTransmitCount = 0;

    var RArecdBuffer = new Uint8Array(data);
        if (RArecdBuffer[0] == BT_CMD_RESPONSE) {
            switch (RArecdBuffer[1]) {

                case status1_from_PSU:
                    RAread_status1_from_PSU(RArecdBuffer);
                    //RAGet_CAN_Information(AssetID,status2_from_PSU);
                    break;

                case status2_from_PSU:
                    RAread_status2_from_PSU(RArecdBuffer);
                    //RAGet_CAN_Information(AssetID,Warnings1_from_PSU);
                    break;

                case Warnings1_from_PSU:        // This should be changed to follow on and read Warnings 2 once the PT1 starts updating and storing that data table.  21/10/15
                    RAread_warnings1_from_PSU(RArecdBuffer);
                    //RAGet_CAN_Information(AssetID,levels2_from_PSU);
                    break;

                case Warnings2_from_PSU:        // Below has not been integrated into PT1 yet as of 21/10/15
                    RAread_warnings2_from_PSU(RArecdBuffer);
                    //RAGet_CAN_Information(AssetID, levels2_from_PSU);
                    break;

                case levels2_from_PSU:
                    RAread_levels2_from_PSU(RArecdBuffer);
                    //RAGet_CAN_Information(AssetID,levels3_from_PSU);
                    break;

                case levels3_from_PSU:
                    RAread_levels3_from_PSU(RArecdBuffer);
                    //RAGet_CAN_Information(AssetID,current_options_settings1_from_PSU);
                    break;

                case current_options_settings1_from_PSU:
                    RAread_options1_from_PSU(RArecdBuffer);
                    //RAGet_CAN_Information(AssetID,current_options_settings2_from_PSU);
                    break;

                case current_options_settings2_from_PSU:
                    RAread_options2_from_PSU(RArecdBuffer);
                   // RAGet_CAN_Information(AssetID,current_options_settings3_from_PSU);
                    break;

                case current_options_settings3_from_PSU:
                    RAread_options3_from_PSU(RArecdBuffer);
                    break;
                    // Heating below code has not been adapted for Remote App
                case current_heating_on_times_from_PSU:
                    RAread_heating_times_from_PSU(RArecdBuffer);
                    RAGet_CAN_Information_heating(1, RArecdBuffer[4], current_heating_target_room_temp_from_PSU);
                    break;

                case current_heating_target_room_temp_from_PSU:
                    RAread_heating_room_temperature_from_PSU(RArecdBuffer);
                    RAGet_CAN_Information_heating(1, RArecdBuffer[4], current_heating_target_water_temp_from_PSU);
                    break;

                case current_heating_target_water_temp_from_PSU:
                    RAread_heating_water_temperature_from_PSU(RArecdBuffer);
                    RAconfirmType = 0;
                    RAtransmitStatus = 0;
                    RArefreshpages();
                    RArestartTimers();
                    RAhidedelaytimer("tracking");
                    break;
                    // Heating code above requires adapting if to be used for Remote App
                default:
                    RAmessageReceivedID = 999;
                    RAtransmitStatus = 0;
                    break;
            };
        }
};

function RAbyte2hex(i) {
    return (i + 0x1000).toString(16).substr(-2).toUpperCase();  // to get padding ie 0x03 not 0x3 add 0x1000 then remove
    //return i.toString(16).toUpperCase();  //this does not pad
}


function RAbytesToString(buffer) {
    var theString = "";
    var thisByte;
    for (var i = 0; i < buffer.length; i++) {
        thisByte = RAbyte2hex(buffer[i]);
        theString += thisByte;
    }
    return theString;
};


function RAstringToBytes(theString) {
    var myArray = new Uint8Array(ReturnMessageLength + 10);
    var charPos = 0;
    var thisOne = 0;
    var arrayPos = 0;
    for (var i = 0, l = theString.length; i < l; i++) {
        if (theString[i] == '-') {
            charPos = 0;
            thisOne = 0;
            arrayPos++;
            continue;
        }
        //myArray[i] = theString.charCodeAt(i);
        var theValue;
        var theChar = theString.charCodeAt(i);
        if ((theChar >= 48) && (theChar <= 57)) {
            theValue = theChar - 48;
        }
        else {
            theValue = theChar - 65+10;
        }

        if (charPos == 0) {

            thisOne = theValue * 16;
            charPos = 1;
        }
        else {
            thisOne += theValue;
            myArray[arrayPos] = thisOne;
        }
    }

    return myArray;
};