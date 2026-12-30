//
//
var lastError = new Date();
var inActivityTimer;
var BleMessageCount = 0; // Counter for Debugging
var BleErrorCount = 0;  // Counter for Debugging
var ID11PressLevels = 0;
var ID11pressSpare = 1;
var ID11pressBatterySelect = 2;
var ID11pressPumpOnOff = 3;
var ID11pressPowerOnOff = 4;
var ID11pressCabinLightsOnOff = 5;
var ID11pressAwningLightsOnOff = 6;
var ID11pressTankFill_HeaterOnOff = 7;
var ID11pressEntryLightOnOff = 8;
var ID11pressDimmer1OnOff = 9;
var ID11pressDimmer2OnOff = 10;
var ID11pressBothDimmersOnOff = 11;
var ID11pressBTPairingOnOff = 100;
var ID11pressSaveSettingsOnOff = 101;
var ID11pressResetSettings = 102;
var ID11pressCalibrateAmmeter = 103;
var ID11pressBlueToothDelete = 104;
var ID11pressAlde3020SetTime = 105;
var ID11pressSendHeaterTimes = 106;
var ID11pressSendBulkData = 107;
var ID11pressHeatingBoostOnOff = 108;
var commandSent = 0; // Used for checking return message is correct.
var failedTransmitCount = 0;  // Counter for failed bluetooth transmissions.
var connectionQuality = 0;  // To help decide how to display we have connection issues with out showing visual pop up.
var writeconfirmation = -5;      // Counter for Heating ID's
var transmitStatus = 99;  // 0 = its ok to send some data, 99 = not connected.
var LiveUpdate = 0; // LiveUpdate is app only variable for making power page update every second approx.

// TransmitSatus flags to identify what type of message is transmitting for failure procedure - when failed will check transmitstatus type and re-request message or id etc.
var transmitIDUpdate = 1;
var transmitID11SwitchPress = 2;
var transmitWriteToCanIDpdate = 3;
var transmitWriteToCanHeatingUpdate = 4;
var transmitLoadHeatingTables = 5;
// end of Transmit Flags
var memFlag1 = 0;   // memory register to remember ID value for transmition for failed attempts
var memFlag2 = 0;   // memory register to remember message type value for transmition for failed attempts
var memFlag3 = 0;   // memory register to remember message type value for transmition for failed attempts
var memFlag4 = 0;   // memory register for loading heater ID tables commands, first command is 1
var memFlag5 = 0;   // memory register for loading heater ID tables commands, 2nd command is day of week
var memFlag6 = 0;   // memory register for loading heater ID tables commands, last command is id table.

var GlobalDaynum = 0;       // Copy of DAYnum to carry value to new array.
var confirmType = 0;        // type of acknowledgement

var connectionStatus = "none"; // none, BLE or Internet
var frostWarning = 0;    // Internet frostwarning indicator.

// Device ID is required as a global variable to be usable through out BLE functions.
var deviceId;

// To keep track of Disconnection Errors in Current BLE platform to prevent potential cycle of errors.
var OnDisError = 0; // 0 = No disconnection error, 1 = disconnection error.

// Canbus ID's
var commands_or_data_to_PSU = 11;  // Write to
var status1_from_PSU = 50;         // read only
var status2_from_PSU = 51;         // read only
var status3_from_PSU = 52;         // read only
var status4_from_PSU = 53;         // read only
var Warnings1_from_PSU = 90;       // read only
var Warnings2_from_PSU = 91;       // read only
var levels2_from_PSU = 131;        // read only
var levels3_from_PSU = 132;        // read only
var AL_KO_ATC = 216;               // read only

var current_options_settings1_from_PSU = 134;  // Not APP Controlled - read only
var change_options_settings1 = 174;            // Not APP Controlled - could be wrote to if required ?

var current_options_settings2_from_PSU = 135;   // read only
var change_options_settings2 = 175;             // write to

var current_options_settings3_from_PSU = 133;   // read only
var change_options_settings3 = 173;             // write to

var current_options_settings4_from_PSU = 140;   // read only
var change_options_settings4 = 180;             // write to

var dometic_aircon_from_PSU = 142;          // read only
var change_dometic_aircon_settings = 182;   // write to

var current_heating_on_times_from_PSU = 136;    // read only
var change_current_heating_on_times = 176;      // write to

var current_heating_target_room_temp_from_PSU = 137;    // read only
var change_current_heating_target_room_temp = 177;      // write to

var current_heating_target_water_temp_from_PSU = 138;   // read only
var change_current_heating_target_water_temp = 178;     // write to

// Bluetooth message component variables
var MESSAGE_LENGTH = 20;
var BT_CMD_GET = 2;
var BT_CMD_RET = 3;
var BT_CMD_RESPONSE = 4;
var DUMMY = 0;
var confirmation = 67;  // confirmation code - currently letter C but will change also ONDATA section to change and fill out (Currently 20 string ABCEDEF.... sent back so we just look for C as confirmation on write commands).
var sendBuffer = new Uint8Array(MESSAGE_LENGTH);

//Bluetooth Service ID's - set at hardware end.
var SAR1 = {
    serviceUUID: "6E400001-B5A3-F393-E0A9-E50E24DCCA9E",
    txCharacteristic: "6E400002-B5A3-F393-E0A9-E50E24DCCA9E", // transmit is from the phone's perspective
    rxCharacteristic: "6E400003-B5A3-F393-E0A9-E50E24DCCA9E"  // receive is from the phone's perspective
};

var DeviceListArray = [];

document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    // Event Listeners for Demo Bluetooth Page
    //deviceList.addEventListener('click', connect, false); // Allows user to scroll through and a clear tap will select the unit they wish to connect to
    disconnectButton.addEventListener('click', disconnect, false);
    var cell = document.querySelectorAll('.ConnectionStatus');
    for (var i = 0; i < cell.length; i++) {
        cell[i].addEventListener('click', reConnect, false);        // Add event listener to all buttons marked with css class ConnectionStatus to connect or disconnect bluetooth.
    }
    check_bluetooth_on.addEventListener('click', check_ble_on, false);
    //turn_bluetooth_on.addEventListener('click', turn_ble_on, false);
    scan_for_BLE.addEventListener('click', scan_for_BLE_devices, false);
    debugButton.addEventListener('click', showDebugData, false);
    debugPage.hidden = true;
    if (debug === "on") {
        debugPage.hidden = false;
    }
    detailPage.hidden = true;
}

function showDebugData() {
    navigator.notification.alert(
    'Total Messages Rcd :' + BleMessageCount + ' Total Errors : ' + BleErrorCount + '',  // message
    alertDismissed,         // callback
    'Swift Command',            // title
    'Done'                  // buttonName
);
}

// Normal get Can information call not to be used for requesting heating information
function Get_CAN_Information(ID) {
        transmitStatus = transmitIDUpdate;
        memFlag3 = ID;
        var success = function () {
            if (debug === "on") {
                console.log("success WRITE request for information from ID:" + ID);
            }
        };

        var failure = function () {
            if (debug === "on") {
                console.log("Failed WRITE request for information from ID:" + ID);
            }
            //transmitStatus = 0;
        };

        //var sendBuffer = new Uint8Array(MESSAGE_LENGTH);
        sendBuffer[0] = BT_CMD_GET;
        sendBuffer[1] = DUMMY;
        sendBuffer[2] = ID;
        sendBuffer[3] = ID >> 8;
        for (i = 4; i < MESSAGE_LENGTH; i++) {
            sendBuffer[i] = DUMMY;
        }
        ble.write(deviceId, SAR1.serviceUUID, SAR1.txCharacteristic, sendBuffer.buffer, success, failure);
        transmitTimer = window.setTimeout(function () { clearTransmitTimer(); }, transmitTimerValue);
        if (debug === "on") {
            console.log("SendBuffer = " + sendBuffer);
        }
        commandSent = sendBuffer[2];
}

function changePages() {
    if (($.mobile.activePage.attr('id') === 'home') || ($.mobile.activePage.attr('id') === 'atc') || ($.mobile.activePage.attr('id') === 'tracking')) {
        // do nothing.
    }
    else {
        $.mobile.back();
    }
}

// Heating data only - buffpos 2 = 1 to identify we are looking for a day, buffpos4 = 0-7 to identify which day we are looking for.
function Get_CAN_Information_heating(buffpos2, buffpos4, ID) {
    window.clearTimeout(inActivityTimer);
    inActivityTimer = window.setTimeout(function () { changePages(); }, inActivityTimerValue);
    memFlag4 = buffpos2;
    memFlag5 = buffpos4;
    memFlag6 = ID;
    transmitStatus = transmitLoadHeatingTables;

    var success = function () {
        if (debug === "on") {
            console.log("success WRITE request for information from ID:" + ID + " DAY:" + buffpos4);
         }
    };

    var failure = function () {
        if (debug === "on") {
            console.log("Failed WRITE request for information from ID:" + ID + " DAY:" + buffpos4);
        }
        //transmitStatus = 0;
    };

    //var sendBuffer = new Uint8Array(MESSAGE_LENGTH);
    sendBuffer[0] = BT_CMD_GET;
    sendBuffer[1] = buffpos2;
    sendBuffer[2] = ID;
    sendBuffer[3] = ID >> 8;
    sendBuffer[4] = buffpos4;
    for (i = 5; i < MESSAGE_LENGTH; i++) {
        sendBuffer[i] = DUMMY;
    }

    ble.write(deviceId, SAR1.serviceUUID, SAR1.txCharacteristic, sendBuffer.buffer, success, failure);
    transmitTimer = window.setTimeout(function () { clearTransmitTimer(); }, transmitTimerValue);
    if (debug === "on") {
        console.log("SendBuffer = " + sendBuffer);
    }
    commandSent = sendBuffer[2]; // AD Added 13/02/16 to complete new BT error control and ensure Heating all working.
}

function write_to_CAN_heating(messagecount) {
    window.clearTimeout(inActivityTimer);
    inActivityTimer = window.setTimeout(function () { changePages(); }, inActivityTimerValue);
    transmitStatus = transmitWriteToCanHeatingUpdate;
    writeconfirmation = messagecount;
    var success = function () {
        if (debug === "on") {
            console.log("success WRITE heating data ID:" + sendBuffer[2] + " DAY:" + sendBuffer[4]);
        }
    };

    var failure = function () {
        if (debug === "on") {
            console.log("Failed writing heating data to the SAR1 ID:" + sendBuffer[2] + " Day:" + sendBuffer[4]);
        }
        //transmitStatus = 0;
    };

        //var sendBuffer = new Uint8Array(MESSAGE_LENGTH);
        switch (messagecount) {
            case 3:
                sendBuffer = temporarySendBuffer1;
                break;
            case 2:
                sendBuffer = temporarySendBuffer2;
                break;
            case 1:
                sendBuffer = temporarySendBuffer3;
                break;
        }

    sendBuffer[0] = BT_CMD_RET;
    sendBuffer[1] = DUMMY;

    // switch_number used to allow for growth if more switches added.
    for (i = 5+switch_number; i < MESSAGE_LENGTH; i++) {
        sendBuffer[i] = DUMMY;
    }

    ble.write(deviceId, SAR1.serviceUUID, SAR1.txCharacteristic, sendBuffer.buffer, success, failure);
    transmitTimer = window.setTimeout(function () { clearTransmitTimer(); }, transmitTimerValue);
    if (debug === "on") {
        console.log("SendBuffer = " + sendBuffer);
    }
    commandSent = confirmation; // AD Added 13/02/16 to complete new BT error control and ensure Heating all working.
}

function write_to_CAN_CP_switches(toggleID, messageType) {
    if (toggleID !== ID11pressSendBulkData) {
        window.clearTimeout(inActivityTimer);
        inActivityTimer = window.setTimeout(function () { changePages(); }, inActivityTimerValue);
    }
    transmitStatus = transmitID11SwitchPress;
    memFlag1 = toggleID;
    memFlag2 = messageType;

    var success = function () {
        if (debug === "on") {
            console.log("success Switch Toggle to ID:" + commands_or_data_to_PSU + " : ToggleID: " + toggleID);
        }
        if (messageType === 1) {
            confirmType = ButtonResponseSetting;
        }
        if (messageType === 2) {
            confirmType = 2;
        }
        if (messageType === 3) {
            confirmType = 3;
        }
        if (messageType === 4) {
            confirmType = 4;
        }
        if (messageType === 5) {
            confirmType = 5;
        }
        if (messageType === 6) {
            confirmType = 6;    // For Heaster Boost to turn gas or electric on or off.
        }
    };

    var failure = function () {
        if (debug === "on") {
            console.log("Failed switch Toggle to ID:" + commands_or_data_to_PSU + " : ToggleID: " + toggleID);
        }
        //transmitStatus = 0;
    };

    //var sendBuffer = new Uint8Array(MESSAGE_LENGTH);
    sendBuffer[0] = BT_CMD_RET;
    sendBuffer[1] = DUMMY;
    sendBuffer[2] = commands_or_data_to_PSU;
    sendBuffer[3] = commands_or_data_to_PSU >> 8;
    sendBuffer[4] = toggleID;
    sendBuffer[5] = PSUSerial;
    sendBuffer[6] = dim1Level;
    sendBuffer[7] = dim2Level;
    sendBuffer[8] = ACLimit;
    sendBuffer[9] = BoostHeat;
    sendBuffer[10] = BoostWater;
    sendBuffer[11] = BoostTime;

    for (i = 12; i < MESSAGE_LENGTH; i++) {
        sendBuffer[i] = DUMMY;
    }

    ble.write(deviceId, SAR1.serviceUUID, SAR1.txCharacteristic, sendBuffer.buffer, success, failure);
    transmitTimer = window.setTimeout(function () { clearTransmitTimer(); }, transmitTimerValue);
    if (debug === "on") {
        console.log("SendBuffer = " + sendBuffer);
    }
    commandSent = sendBuffer[2];
}

function write_to_CAN_CP_update(responseSwitch) {
    memFlag1 = responseSwitch;
    window.clearTimeout(inActivityTimer);
    inActivityTimer = window.setTimeout(function () { changePages(); }, inActivityTimerValue);
        transmitStatus = transmitWriteToCanIDpdate;
        var success = function () {
            if (debug === "on") {
                console.log("success Update to ID:" + sendBuffer[2]);
            }
                confirmType = ButtonResponseSetting;
                if (responseSwitch == 1) { confirmType = 6 }; // for new heating boost.
                if (responseSwitch == 2) { confirmType = 7 }; // for new heating boost.
        };
        var failure = function () {
            if (debug === "on") {
                console.log("Failed Update to ID:" + sendBuffer[2]);
            }
        };

        ble.write(deviceId, SAR1.serviceUUID, SAR1.txCharacteristic, sendBuffer.buffer, success, failure);
        transmitTimer = window.setTimeout(function () { clearTransmitTimer(); }, transmitTimerValue);
        if (debug === "on") {
            console.log("SendBuffer = " + sendBuffer);
        }
        commandSent = confirmation; // AD Added 13/02/16 to complete new BT error control and ensure Heating all working.
    }

function clearTransmitTimer() {
    var timeNow = new Date();
    var difference = (timeNow - lastError)/1000;
    if (debug === "on") {
        console.log("Last Error was : " + difference + " milliseconds ago");
    }
    if (difference > 3) {
        connectionQuality = 0;
    } else if (difference > 2) {
        connectionQuality = 1;
    } else if (difference > 1) {
        connectionQuality = 2;
    } else {
        connectionQuality = 3;
    }
    update_connection_symbol();
    lastError = timeNow;
    BleErrorCount++;
    // failedTransmitCount = new counter for failed communication attempts to open new dialog window or something or other to introduce
    // transmitstatus = new control for what type of message is being sent to identify which command should be re-requested.
    closeTimers();
    failedTransmitCount++;
    if (debug === "on") {
        console.log("Failed Transmit number :" + failedTransmitCount);
    }
    if (connectionStatus === "BLE") {
            if (failedTransmitCount < 4) {
                if (transmitStatus === transmitIDUpdate) {
                    if (debug === "on") {
                        console.log("Get CAN Information re-request after failed try.");
                    }
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(memFlag3); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
            }
                else if (transmitStatus === transmitID11SwitchPress) {
                    if (debug === "on") {
                        console.log("Write to CAN CP Switch Press re-request after failed try.");
                    }
                // Complete should remember IDtable number and messagetype and re-request same switch press.
                    commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(memFlag1, memFlag2); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
            }
                else if (transmitStatus === transmitWriteToCanIDpdate) {
                    if (debug === "on") {
                        console.log("Write to CAN ID Table update re-request after failed try.");
                    }
                // Update ID table with Data - works for all ID tables as Send Buffer is loaded by function prior to sending so repeating should work fine.
                    commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_update(memFlag1); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
            }
                else if (transmitStatus === transmitWriteToCanHeatingUpdate) {
                    if (debug === "on") {
                        console.log("Write to CAN HEATING update re-request after failed try.");
                    }
                // Re-send last heating write update
                    commandRequestTimer = window.setTimeout(function () { write_to_CAN_heating(writeconfirmation); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
            }
                else if (transmitStatus === transmitLoadHeatingTables) {
                    if (debug === "on") {
                        console.log("Load Heating Table update re-request after failed try.");
                    }
                // Re-try to load last heating table ID
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information_heating(memFlag4, memFlag5, memFlag6); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
            }
        }
            else if (failedTransmitCount > 3) {
            failedTransmitCount = 0; // reset failed transmit count and report full error to app and notify user failure to update data 
            // below is to clear all timers and cause pages to reset to be usable
            if (activePage === "lighting") {
                // Do nothing;
            }
            else if (activePage === "water") {
                // Do nothing;
            }
            else if (activePage === "dometicFridge") {
                // Do nothing;
            }
            else if (activePage === "dometicAirCon") {
                // Do nothing;
            }
            else if (activePage === "trumaACAirCon") {
                // Do nothing;
            }
            else if (activePage === "heating") {
                $.mobile.loading("hide");
                $("#heating").removeClass('ui-disabled');
            }
            else if (activePage === "heating_Alde") {
                $.mobile.loading("hide");
                $("#heating_Alde").removeClass('ui-disabled');
            }
            else if (activePage === "heating_Truma") {
                $.mobile.loading("hide");
                $("#heating_Truma").removeClass('ui-disabled');
            }
            else if (activePage === "heating_Whale") {
                $.mobile.loading("hide");
                $("#heating_whale").removeClass('ui-disabled');
            }
            else if (activePage === "power") {
                // Do nothing;
            } else if (activePage === "bluetooth") {
                $("body").removeClass('ui-disabled');
                $.mobile.loading("hide");
            }

            resetAndRestart();
            writeconfirmation = -5;
            memFlag1 = "";
            memFlag2 = "";
            memFlag3 = "";
            memFlag4 = "";
            memFlag5 = "";
            memFlag6 = "";
            }
            else {
                if (debug === "on") {
                    console.log("What the heck are we doing here ???????????????????.");
                }
            }
    }
    else {
        failedTransmitCount = 0;
        confirmType = 0;
        transmitStatus = 99;
        refreshpages();
        writeconfirmation = -5;
        memFlag1 = "";
        memFlag2 = "";
        memFlag3 = "";
        memFlag4 = "";
        memFlag5 = "";
        memFlag6 = "";
    }
}

// check BLE Turned On
function check_ble_on() {
    ble.isEnabled(
        function () {
            $("#popupBLEOn").popup("open");
        },
        function () {
            $("#popupBLEOff").popup("open");
        }
    );
}

// Scan for BLE Devices
function scan_for_BLE_devices() {
    DeviceListArray = [];
      var  timenow = new Date();
      timenow = timenow.getTime();

      if (timenow < RALastMessageTime) {
          navigator.notification.alert(
'If you have used Remote App within the last 5 minutes your vehicle will not advertise its Bluetooth location and you will not be able to connect until 5 minutes has passed.',  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);
    }
    deviceList.innerHTML = '';

    $("#bluetooth").addClass('ui-disabled');
    $.mobile.loading("show", {
        text: "Scanning ...",
        textVisible: true
    });

    if (devicePlatform === "Android") { 
        ble.scan([], scanTimer, onDiscoverDevice, onError);
    } else {
        ble.scan([SAR1.serviceUUID], scanTimer, onDiscoverDevice, onError);
    }

    scanTimeOut = setTimeout(function () { $.mobile.loading("hide"); $("#bluetooth").removeClass('ui-disabled'); }, (scanTimer*1000)+350); // Times ScanTimer x 1000 to get it into milliseconds
}

function onDiscoverDevice(device) {
    // Check that scanned device is actually a Swift Vehicle first.
    var string = device.name;

    try {



        var substring = "SWIFT_BLE";
        if (string.indexOf(substring) !== -1) {
            // Perform check that device.id does not already exist in the devicelist Array to stop duplicate finds of vehicles.
            var arrayTest = $.inArray(device.id, DeviceListArray) // this will return -1 if id is not in the array
            if (arrayTest === -1) {
                DeviceListArray.push(device.id) // Add device to list of found devices.

                var listItem = document.createElement('li'),
                    html = "<a href='#' onclick='event.preventDefault(); connect(&#34;" + device.id + "&#34;); return false;'>" +
                    "<img src='images/Bluetooth/vehicle_search.png'>" +
                    "<p class='deviceName'>" + device.name + "</p>" +
                    "<p id='deviceDetails'>RSSI: " + device.rssi + "&nbsp;|&nbsp;" + device.id + "</p></a>";

                listItem.dataset.deviceId = device.id;  // TODO
                listItem.innerHTML = html;
                deviceList.appendChild(listItem);
                $('#deviceList').listview('refresh');
            } else {
                // Device was already found so duplicate do not add to array list.
            }
        } else {
            // Device was not a Swift Vehicle so do not add to array list.
        }
    }
    catch (err) {
        message.innerHTML = "You are here!!: " + err + ".";
    }
}


//function onDiscoverDevice(device) {
//    var listItem = document.createElement('li'),
//html = '<b style="color:#00ccff; text-shadow:none;font-size:160%;">' + device.name + '</b><br/>' +
// '<i style="color:#00ccff; text-shadow:none;font-size:120%;">RSSI: ' + device.rssi + '&nbsp;|&nbsp;' +
// device.id + '</i>';

//    listItem.dataset.deviceId = device.id;  // TODO
//    listItem.innerHTML = html;
//    deviceList.appendChild(listItem);
//}

function connectExtras() {
    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(current_options_settings3_from_PSU); }, sleeptime);
    transmitStatus = 0;
    check_bluetooth_connection();
    disconnectButton.dataset.deviceId = deviceId;
    showDetailPage();
    connectionStatus = "BLE";
    hasEverConnected = "yes";
   // $("body").removeClass('ui-disabled');
    pageLoadTimers();
}

function connect(devID) {
    connectionQuality = 0;
    BleMessageCount = 0;
    BleErrorCount = 0;
    if (devID === undefined) {
        return;
    } // above function should resolve undefined errors on BLE connect.
    deviceId = devID,
       onConnect = function () {
           OnDisError = 0;
           closeTimers();
           $("body").addClass('ui-disabled');
           $.mobile.loading("show", {
               text: "Connecting to Device",
               textVisible: true
           });
           loadingPageTimer = window.setTimeout(function () { connectExtras(); }, (preConnectTimer + afterConnectTimer));
           //loadingPageTimer = window.setTimeout(function () { $.mobile.loading("hide"); connectExtras(); }, (preConnectTimer + afterConnectTimer));
           startNotificationTimer = window.setTimeout(function () { ble.startNotification(deviceId, SAR1.serviceUUID, SAR1.rxCharacteristic, onData, onError); }, preConnectTimer);
       };
    ble.connect(deviceId, onConnect, onError);
}

//function connect(e) {
//    connectionQuality = 0;
//    BleMessageCount = 0;
//    BleErrorCount = 0;
//    var test = e.target.dataset.deviceId;
//    if (test === undefined) {
//        return;
//    } // above function should resolve undefined errors on BLE connect.
//    deviceId = e.target.dataset.deviceId,
//       onConnect = function () {
//           closeTimers();
//           $("body").addClass('ui-disabled');
//           $.mobile.loading("show", {
//               text: "Connecting to Device",
//               textVisible: true
//           });
//           loadingPageTimer = window.setTimeout(function () { connectExtras(); }, (preConnectTimer + afterConnectTimer));
//           //loadingPageTimer = window.setTimeout(function () { $.mobile.loading("hide"); connectExtras(); }, (preConnectTimer + afterConnectTimer));
//           startNotificationTimer = window.setTimeout(function () { ble.startNotification(deviceId, SAR1.serviceUUID, SAR1.rxCharacteristic, onData, onError); }, preConnectTimer);
//       };
//    ble.connect(deviceId, onConnect, onError);
//}

function reConnectExtras() {
    transmitStatus = 0;
    check_bluetooth_connection();
    disconnectButton.dataset.deviceId = deviceId;
    showDetailPage();
    connectionStatus = "BLE";
    hasEverConnected = "yes";
    $("body").removeClass('ui-disabled');
    pageLoadTimers();
}

function reConnect(e) {
    connectionQuality = 0;
    BleMessageCount = 0;
    BleErrorCount = 0;
    if (connectionStatus === "none") {
        if (hasEverConnected === "yes") {
            var onReConnect = function () {
                OnDisError = 0;
                closeTimers();
                $("body").addClass('ui-disabled');
                $.mobile.loading("show", {
                    text: "Reconnecting to Device",
                    textVisible: true
                });
                loadingPageTimer = window.setTimeout(function () { $.mobile.loading("hide"); reConnectExtras(); }, (preConnectTimer + afterConnectTimer));
                startNotificationTimer = window.setTimeout(function () { ble.startNotification(deviceId, SAR1.serviceUUID, SAR1.rxCharacteristic, onData, onError); }, preConnectTimer);
            };
            ble.connect(deviceId, onReConnect, onError);
        }
        else if (hasEverConnected === "no") {
            $.mobile.changePage("#bluetooth", {
                transition: "none",
                changeHash: true
            });
        }
    } else
        if (connectionStatus === "BLE") {
            $('#disconnectButton').click();
        }
}

function onData(data) { // data received from SAR1
    BleMessageCount++;
    var recdBuffer = new Uint8Array(data);
    if (debug === "on") {
        console.log("RecdBuffer = " + recdBuffer);
    }
    if (recdBuffer[2] === confirmation) {
        if ((commandSent !== commands_or_data_to_PSU) && (commandSent !== confirmation)) {
            if (debug === "on") {
                console.log("Returned Message does not match sent message");
            }
            return;
        }
    } else if (recdBuffer[2] !== commandSent) {
        if (debug === "on") {
            console.log("Returned Message does not match sent message");
        }
        return;
    }
    if (debug === "on") {
        console.log("Returned Message matches request so we process it");
    }
    // Below checks how long last error was and updates connection symbol if things have improved.
    var timeNow = new Date();
    var difference = (timeNow - lastError) / 1000;
    if (debug === "on") {
        console.log("Last Error was : " + difference + " seconds ago");
    }
    if (difference > 3) {
        connectionQuality = 0;
    } else if (difference > 2) {
        connectionQuality = 1;
    } else if (difference > 1) {
        connectionQuality = 2;
    } else {
        connectionQuality = 3;
    }
    window.clearTimeout(transmitTimer);
    failedTransmitCount = 0;

        if (recdBuffer[0] === BT_CMD_RESPONSE) {
        switch (recdBuffer[2]) {

            case AL_KO_ATC:
                read_ATC_Data_from_PSU(recdBuffer);
                resetAndRestart();
                break;

            case status1_from_PSU:
                read_status1_from_PSU(recdBuffer);
                if (activePage === "dometicFridge" || activePage === "dometicAirCon" || activePage === "trumaACAirCon") {
                    // this is the last CAN ID for the Fridge and AIRCON Page.
                    resetAndRestart();
                    firstload = "false";
                    break;
                } 
                commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(status2_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                break;

            case status2_from_PSU:
                read_status2_from_PSU(recdBuffer);
                if ((firstload === "true") || (activePage === "water") || (activePage === "power")) {
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(Warnings1_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                }
                else if (activePage === "lighting") {
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(levels3_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                }
                else if ((activePage === "heating_Alde") || (activePage === "heating_Truma") || (activePage === "heating_Whale")) {
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(Warnings2_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                }
                break;

            case status4_from_PSU:
                read_status4_from_PSU(recdBuffer);
                if (ModelYearId53 >= 18) {
                    if (PSUSerialId53 >= 19) {
                        if (activePage === "dometicFridge") {
                            commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(current_options_settings4_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                            break;
                        }
                        if (activePage === "dometicAirCon") {
                            commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(dometic_aircon_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                            break;
                        }
                            if (activePage === "trumaACAirCon") {
                                commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(dometic_aircon_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                                break;
                        }
                    }
                }
                // If ModelYear or PSUSerial are too low then we carry on with the firstload procedure.
                firstload = "true"; // We want to go through the first load process each time whilst on the page.
                resetAndRestart();
                break;

            case Warnings1_from_PSU:
                read_warnings1_from_PSU(recdBuffer);
                if (activePage !== "power") {
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(Warnings2_from_PSU) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                } else {
                    if (LiveUpdate === 1) {  // Power Page is on constant refresh jump to levels3 from psu
                        commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(levels3_from_PSU) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                    } else {        // Power page follows all other pages
                        commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(Warnings2_from_PSU) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                    }
                };
                break;

            case Warnings2_from_PSU:
                read_warnings2_from_PSU(recdBuffer);
                if (activePage === "dometicFridge" || activePage === "dometicAirCon" || activePage === "trumaACAirCon") {
                    if (PT1SWVersion >= 26 || PT1SWVersion < 10) {
                        commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(status4_from_PSU) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                        break;
                    }
                    // PT1 Software version was not high enough so we do not continue.
                    firstload = "true"; // We want to go through the first load process each time whilst on the page.
                    resetAndRestart();
                    break;
                }
                commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(levels2_from_PSU) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                break;

            case levels2_from_PSU:
                read_levels2_from_PSU(recdBuffer);
                commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(levels3_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                break;

            case levels3_from_PSU:
                read_levels3_from_PSU(recdBuffer);
                if ((firstload === "true") || (activePage === "lighting") || (activePage === "water") || (activePage === "heating_Alde") || (activePage === "heating_Truma") || (activePage === "heating_Whale")) {
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(current_options_settings1_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                }
                else if (activePage === "power") {
                    if (LiveUpdate === 1) {  // Power Page Update is finished break out
                        resetAndRestart();
                    } else {        // Power page follows all other pages
                        commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(current_options_settings1_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                    }
                }
                break;

            case current_options_settings1_from_PSU:
                read_options1_from_PSU(recdBuffer);
                commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(current_options_settings2_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                break;

            case current_options_settings2_from_PSU:
                read_options2_from_PSU(recdBuffer);
                commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(current_options_settings3_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                break;

            case current_options_settings3_from_PSU:
                read_options3_from_PSU(recdBuffer);
                if (activePage === "heating") {
                    resetAndRestart();
                    $("body").removeClass('ui-disabled');
                    $.mobile.loading("hide");
                    if (Heat == 0) {
                        $("#heatingPageLink").attr("href", "#heating");
                    } else if (Heat == 1) {
                        $("#heatingPageLink").attr("href", "#heating_Alde");
                        $.mobile.changePage("#heating_Alde", {
                            transition: "none",
                            changeHash: false
                        });
                    } else if (Heat == 2) {
                        $("#heatingPageLink").attr("href", "#heating_Truma");
                        $.mobile.changePage("#heating_Truma", {
                            transition: "none",
                            changeHash: false
                        });
                    } else if (Heat == 3) {
                        $("#heatingPageLink").attr("href", "#heating_Whale");
                        $.mobile.changePage("#heating_Whale", {
                            transition: "none",
                            changeHash: false
                        });
                    }
                    window.localStorage.setItem("HeatingType", Heat); // Save heater type in to phone memory so heater page is always showing correctly after first connect.
                    firstload = "false";
                    break;
                }
                if (activePage === "fridge") {
                    resetAndRestart();
                    $("body").removeClass('ui-disabled');
                    $.mobile.loading("hide");
                    if (Fridge == 0) {
                        $("#fridgePageLink").attr("href", "#fridge");
                    }
                    else if (Fridge == 1) {
                        $("#fridgePageLink").attr("href", "#dometicFridge");
                        $.mobile.changePage("#dometicFridge", {
                            transition: "none",
                            changeHash: false
                        });
                    }
                    else if (Fridge == 2) {
                        $("#fridgePageLink").attr("href", "#dometicFridge");
                        $.mobile.changePage("#dometicFridge", {
                            transition: "none",
                            changeHash: false
                        });
                    }
                    else if (Fridge == 3) {
                        $("#fridgePageLink").attr("href", "#fridge");
                    }
                    window.localStorage.setItem("FridgeType", Fridge); // Save Fridge type in to phone memory so fridge page is always showing correctly after first connect.
                    firstload = "false";
                    break;
                };
                if (activePage === "aircon") {
                    resetAndRestart();
                    $("body").removeClass('ui-disabled');
                    $.mobile.loading("hide");
                    if (Cool == 0) {
                        $("#airconPageLink").attr("href", "#aircon");
                    }
                    else if (Cool == 1) {
                        $("#airconPageLink").attr("href", "#trumaACAirCon");
                        $.mobile.changePage("#trumaACAirCon", {
                            transition: "none",
                            changeHash: false
                        });
                    }
                    else if (Cool == 2) {
                        $("#airconPageLink").attr("href", "#dometicAirCon");
                        $.mobile.changePage("#dometicAirCon", {
                            transition: "none",
                            changeHash: false
                        });
                    }
                    window.localStorage.setItem("AirConType", Cool); // Save Fridge type in to phone memory so fridge page is always showing correctly after first connect.
                    firstload = "false";
                    break;
                };

                if ((activePage === "lighting") || (activePage === "water") || (activePage === "power") || (activePage === "heating_Alde") || (activePage === "heating_Truma") || (activePage === "heating_Whale")) {
                    resetAndRestart();
                } else if (activePage === "bluetooth") {
                    $("body").removeClass('ui-disabled');
                    $.mobile.loading("hide");
                    // Check for heating system and adjust link to ensure correct page is available to user.
                    if (Heat == 0) {
                        $("#heatingPageLink").attr("href", "#heating");
                    } else if (Heat == 1) {
                        $("#heatingPageLink").attr("href", "#heating_Alde");
                    } else if (Heat == 2) {
                        $("#heatingPageLink").attr("href", "#heating_Truma");
                    } else if (Heat == 3) {
                        $("#heatingPageLink").attr("href", "#heating_Whale");
                    }
                    window.localStorage.setItem("HeatingType", Heat); // Save heater type in to phone memory so heater page is always showing correctly after first connect.

                    // Check for Fridge installed and adjust link to ensure correct page is available to user.
                    if (Fridge == 0) {
                        $("#fridgePageLink").attr("href", "#fridge");
                    } else if (Fridge == 1) {
                        $("#fridgePageLink").attr("href", "#dometicFridge");
                    }
                    else if (Fridge == 2) {
                        $("#fridgePageLink").attr("href", "#dometicFridge");
                    }
                    else if (Fridge == 3) {
                        $("#fridgePageLink").attr("href", "#fridge");
                    }
                    window.localStorage.setItem("FridgeType", Fridge); // Save Fridge type in to phone memory so fridge page is always showing correctly after first connect.

                    // Check for Aircon installed and adjust link to ensure correct page is available to user.
                    if (Cool == 0) {
                        $("#airconPageLink").attr("href", "#aircon");
                    } else if (Cool == 1) {
                        $("#airconPageLink").attr("href", "#trumaACAirCon");
                    } else if (Cool == 2) {
                        $("#airconPageLink").attr("href", "#dometicAirCon");
                    }
                    window.localStorage.setItem("AirConType", Cool); // Save Fridge type in to phone memory so fridge page is always showing correctly after first connect.
                    
                    $("#gotoIndex").click(); // Blooming anything to get Index to remain in Memory. Back button on bluetooth page is now clicked to ensure Index is stored in Memory. Using Jquery functions causes MONSTER ISSUES DO NOT GO THERE !!.
                }
                firstload = "false";
                break;

            case current_options_settings4_from_PSU:
                // Refrigeration Page only.
                read_options4_from_PSU(recdBuffer);
                commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(status1_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                break;

            case dometic_aircon_from_PSU:
                // Dometic Aircon Page only.
                read_dometic_aircon_from_PSU(recdBuffer);
                commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(status1_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                break;

            case current_heating_on_times_from_PSU:
                currentPage = "";
                if (activePage === "heating") { currentPage = "" } else if (activePage === "heating_Alde") { currentPage = "Alde" } else if (activePage === "heating_Truma") { currentPage = "Truma" } else if (activePage === "heating_Whale") { currentPage = "Whale" };
                read_heating_times_from_PSU(currentPage, recdBuffer);
                commandRequestTimer = window.setTimeout(function () { Get_CAN_Information_heating(1, recdBuffer[4], current_heating_target_room_temp_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                break;

            case current_heating_target_room_temp_from_PSU:
                currentPage = "";
                if (activePage === "heating") { currentPage = "" } else if (activePage === "heating_Alde") { currentPage = "Alde" } else if (activePage === "heating_Truma") { currentPage = "Truma" } else if (activePage === "heating_Whale") { currentPage = "Whale" };
                read_heating_room_temperature_from_PSU(currentPage, recdBuffer);
                commandRequestTimer = window.setTimeout(function () { Get_CAN_Information_heating(1, recdBuffer[4], current_heating_target_water_temp_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                break;

            case current_heating_target_water_temp_from_PSU:
                currentPage = "";
                if (activePage === "heating") { currentPage = "" } else if (activePage === "heating_Alde") { currentPage = "Alde" } else if (activePage === "heating_Truma") { currentPage = "Truma" } else if (activePage === "heating_Whale") { currentPage = "Whale" };
                read_heating_water_temperature_from_PSU(currentPage,recdBuffer);
                resetAndRestart();

                if (currentPage === "Alde") {
                    $.mobile.loading("hide");
                    $("#heating_" + currentPage).removeClass('ui-disabled');
                    save_timer_dataAlde();
                } else if (currentPage === "Truma") {
                    $.mobile.loading("hide");
                    $("#heating_" + currentPage).removeClass('ui-disabled');
                    save_timer_dataTruma();
                } else if (currentPage === "Whale") {
                    $.mobile.loading("hide");
                    $("#heating_" + currentPage).removeClass('ui-disabled');
                    save_timer_dataWhale();
                } else {
                    $.mobile.loading("hide");
                    $("#heating").removeClass('ui-disabled');
                }
                break;

            default:
                if (debug === "on") {
                    console.log("Default alert - ID did not match anything in ID MAP");
                }
                messageReceivedID = 999;
                transmitStatus = 0;
                break;
        }
    }
    else if (recdBuffer[2] === confirmation) {  // this checks return message for confirmation of write command this to be filled out.
        writeconfirmation--;
        if (writeconfirmation > 0) {
            commandRequestTimer = window.setTimeout(function () { write_to_CAN_heating(writeconfirmation); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
        }
        else if (writeconfirmation === 0) {
            writeconfirmation = -5;
            $.mobile.loading("hide");
            if (activePage === "heating") {
                $("#heating").removeClass('ui-disabled');
            } else if (activePage === "heating_Alde") {
                $("#heating_Alde").removeClass('ui-disabled');
            } else if (activePage === "heating_Truma") {
                $("#heating_Truma").removeClass('ui-disabled');
            } else if (activePage === "heating_Whale") {
                $("#heating_Whale").removeClass('ui-disabled');
            };
            
            resetAndRestart();
        }
        if (confirmType === 3) {
            confirmType = 0;
            commandRequestTimer = window.setTimeout(function () { Get_CAN_Information_heating(1, GlobalDaynum, current_heating_on_times_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
        }
        else if (confirmType === 1) {
            confirmType = 0;
            transmitStatus = transmitID11SwitchPress;
            commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 2); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
        }
        else if (confirmType === 4) { // After Bulk Update we load first CAN ID for the selected Page.
            confirmType = 0;
            if (activePage === "dometicFridge") {
                if (firstload === "true") { // We need to check model and year and S/W for platforms before trying to update the page.
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(Warnings2_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                } else { // We have confirmed the vehicle has fridge or aircon and can proceed to load data only.
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(current_options_settings4_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                }

            } else if (activePage === "dometicAirCon") {
                if (firstload === "true") { // We need to check model and year and S/W for platforms before trying to update the page.
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(Warnings2_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                } else { // We have confirmed the vehicle has fridge or aircon and can proceed to load data only.
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(dometic_aircon_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                }
            } else if (activePage === "trumaACAirCon") {
                if (firstload === "true") { // We need to check model and year and S/W for platforms before trying to update the page.
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(Warnings2_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                } else { // We have confirmed the vehicle has fridge or aircon and can proceed to load data only.
                    commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(dometic_aircon_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
                }

            } else {
                commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(status1_from_PSU); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
            }
        }
        else if (confirmType === 5) { // For Heater Boost, after sending command to update heat boost settings, then send command to turn on heater boost function.
            // This is required due to original Panel PSU Software did not read boost settings after cmd 108 was sent. Spotted 29/09/2015
            // This confirm type can be removed for future revisions once agreed with Sargent - DEBUG
            confirmType = 0;
            commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressHeatingBoostOnOff, 1); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
        }
        else if (confirmType === 6) {
            confirmType = 0;
            commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11PressLevels, 5) }, sleeptime); // Third Stage of Heating Boost. Update ID11 with new Boost values and then set up command 5 to perform next Switch press for ID 11 after confirmation.
        }
        else if (confirmType === 7) {
            confirmType = 0;
            commandRequestTimer = window.setTimeout(function () { write_options3_from_PSU(1) }, sleeptime); // Second stage of heating boost function.Set the heater power settings.
        }
        else if (confirmType === 2) {
                $.mobile.loading("hide");
                   if (activePage === "heating") {
                $("#heating").removeClass('ui-disabled');
            } else if (activePage === "heating_Alde") {
                $("#heating_Alde").removeClass('ui-disabled');
            } else if (activePage === "heating_Truma") {
                $("#heating_Truma").removeClass('ui-disabled');
            } else if (activePage === "heating_Whale") {
                $("#heating_Whale").removeClass('ui-disabled');
            };
            resetAndRestart();
        }
    }
    else {
        if (debug === "on") {
            console.log("Received Unsolicited Message - calling failed transmit routine to re-request last update");
        }
        clearTransmitTimer();
    }
}

function resetAndRestart() {
    confirmType = 0;
    transmitStatus = 0;
    refreshpages();
    restartTimers();
}

function autoUpdateBLE(ID) {
    if (connectionStatus === "BLE") {
        if (transmitStatus < 1) {           // Ensure auto updates are not requested whilst unit is already transmitting.
            transmitStatus = transmitIDUpdate;
            commandRequestTimer = window.setTimeout(function () { Get_CAN_Information(ID); }, sleeptime);   // DEBUG to test so we can remove sleep timer.
        } else {
             // if unit is already transmitting then it will reset timers after transmition so do nothing.
        }
    } else {
        if (debug === "on") {
            console.log("Failed to request next autoupdateID");
        }
    }
}

function check_bluetooth_connection() {
    var success = function () {
        connectionStatus = "BLE";  // Change bluetooth connected graphic to show connected symbol
        if (debug === "on") {
            console.log("Still connected to a device");
        }
        update_connection_symbol();
        window.clearTimeout(connectionTimer);
        window.connectionTimer = setTimeout(function () { check_bluetooth_connection(); }, connectionTimerValue);
    };
    var failure = function () {
        connectionStatus = "none";  // Change bluetooth connected graphic to show NOT connected symbol
        transmitStatus = 99;        // DEBUG setting to 99 to disable all buttons when not connected.
        if (debug === "on") {
            console.log("Connection lost to device");
        }
        update_connection_symbol();
    };
    if (transmitStatus === 0) {
        if (debug === "on") {
            console.log("Checking Blue Tooth Connection Auto Timer");
            console.log("Transmit Status is 0 so we are checking if we are still connected to device.");
        }
        ble.isConnected(deviceId, success, failure);
    } else {
        if (debug === "on") {
            console.log("Checking Blue Tooth Connection Auto Timer");
            console.log("Transmit Status isnot 0 so we are resetting timer to try again after preset time.");
        }
        window.clearTimeout(connectionTimer);
        window.connectionTimer = setTimeout(function () { check_bluetooth_connection(); }, connectionTimerValue);
    }
}

function update_connection_symbol() {
    if (connectionStatus === "BLE") {
        var timeNow = new Date();
        var difference = (timeNow - lastError) / 1000;
        if (debug === "on") {
            console.log("Last Error was : " + difference + " seconds ago");
        }
        if (difference > 3) {
            connectionQuality = 0;
        } else if (difference > 2) {
            connectionQuality = 1;
        } else if (difference > 1) {
            connectionQuality = 2;
        } else {
            connectionQuality = 3;
        }
        if (connectionQuality === 0) { // Green connection symbol all clear everything is good.
            $(".BLEConnectionStatus").attr('src', "images/Index/bluetooth_connected.png");  // Change bluetooth connected graphic to show connected symbol
        }
        if (connectionQuality === 1) { //Yellow connection symbol we are getting some errors.
            $(".BLEConnectionStatus").attr('src', "images/Index/bluetooth_connected_yellow.png");  // Change bluetooth connected graphic to show connected symbol
        }
        if (connectionQuality === 2) { // Amber connection symbol lots of errors connection poor.
            $(".BLEConnectionStatus").attr('src', "images/Index/bluetooth_connected_amber.png");  // Change bluetooth connected graphic to show connected symbol
        }
        if (connectionQuality === 3) { // Red connection symbol lots of errors very poor connection.
            $(".BLEConnectionStatus").attr('src', "images/Index/bluetooth_connected_red.png");  // Change bluetooth connected graphic to show connected symbol
        }
    }
    if (connectionStatus === "none") {
        $(".BLEConnectionStatus").attr('src', "images/Index/bluetooth_no_connection.png");  // Change bluetooth connected graphic to show NOT connected symbol
    }
}

function disconnect(event) {
    var deviceId = event.target.dataset.deviceId;
    ble.disconnect(deviceId, showMainPage, onDisconnectError);
    transmitStatus = 99;
    connectionStatus = "none";
    update_connection_symbol();
    closeTimers();
    refreshpages();
    writeconfirmation = -5;
    confirmType = 0;
    memFlag1 = ""; 
    memFlag2 = "";
    memFlag3 = ""; 
    memFlag4 = "";   
    memFlag5 = "";  
    memFlag6 = "";
}

function showMainPage() {
    mainPage.hidden = false;
    detailPage.hidden = true;
}

function showDetailPage() {
    mainPage.hidden = true;
    detailPage.hidden = false;
}

function alertDismissed() {
    // nothing to see here
}

function onError(reason) {
    // For all BlE communication errors this function is called and clears all connection buttons to force
    // User to search again for device and make new connection.
    deviceList.innerHTML = '';
    $('#disconnectButton').click();
    hasEverConnected = "no";
    $.mobile.loading("hide");
    $("#bluetooth").removeClass('ui-disabled');
    if (activePage === "heating") {
        $("#heating").removeClass('ui-disabled');
    } else if (activePage === "heating_Alde") {
        $("#heating_Alde").removeClass('ui-disabled');
    } else if (activePage === "heating_Truma") {
        $("#heating_Truma").removeClass('ui-disabled');
    } else if (activePage === "heating_Whale") {
        $("#heating_Whale").removeClass('ui-disabled');
    };
    if (debug === "on") {
        console.log("Error : " + reason);
    }

        navigator.notification.alert(
            'Connection Error Please Re-connect',  // message
            alertDismissed,         // callback
            'Swift Command',            // title
            'Done'                  // buttonName
        );
        $("body").removeClass('ui-disabled');
}

function onDisconnectError(reason) {
    if (OnDisError == 1) { // To try and stop the chance of a disconnect error running for ever and going round and round
        // So we introduce counter and if it hits twice without re-connect then we recommend user
        // to restart bluetooth on the device.
        navigator.notification.alert(
    'Bluetooth Disconnect Failure - Please turn Bluetooth off and back on via your device to reset.',  // message
    alertDismissed,         // callback
    'Swift Command',            // title
    'Done'                  // buttonName
);
        $("body").removeClass('ui-disabled');
    }

    // Since version 8.4.1 BLE plugin fails on first disconnect event virtually everytime. 10/10/2016
    // Disconnect failure function calls this failure which re-runs the disconnect again which should work second time.
    // This stops the message popping up for an error and also allows re-use of the reconnect icon to connect
    // back to the same unit retaining all previous functionality.
    deviceList.innerHTML = '';
    $('#disconnectButton').click();
    $.mobile.loading("hide");
    $("#bluetooth").removeClass('ui-disabled');
    if (activePage === "heating") {
        $("#heating").removeClass('ui-disabled');
    } else if (activePage === "heating_Alde") {
        $("#heating_Alde").removeClass('ui-disabled');
    } else if (activePage === "heating_Truma") {
        $("#heating_Truma").removeClass('ui-disabled');
    } else if (activePage === "heating_Whale") {
        $("#heating_Whale").removeClass('ui-disabled');
    };
    if (debug === "on") {
        console.log("Error : " + reason);
    }
    OnDisError = 1;
}
