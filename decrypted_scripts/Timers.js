//
//
//
//
//

connectionTimerValue = 5000; // Length of delay in between connect checks in MS
lightPageTimerValue = 9500; // Length of delay in between updates on lighting page in MS

waterPageTimerValue = 9500; // Length of delay in between updates on lighting page in MS
//waterPageTimerValue = 9500; // Length of delay in between updates on lighting page in MS

heatingPageTimerValue = 9500; // Length of delay in between updates on lighting page in MS
powerPageTimerValue = 9500; // Length of delay in between updates on lighting page in MS
powerPageLiveUpdateTimerValue = 1500; // Length of delay in between updates on lighting page in MS
atcPageTimerValue = 25; // Length of delay in between updates on ATC page in MS
refrigerationTimerValue = 9500; // New for 2018 App.
AirconTimerValue = 9500; // New for 2018 App.

transmitTimer = 0;
autoUpdateLighting = 0;
autoUpdateWater = 0;
autoUpdateHeating = 0;
autoUpdatePower = 0;
autoUpdateATC = 0;
autoUpdateRefrigeration = 0;
autoUpdateAircon = 0;

function closeTimers() {
    window.clearTimeout(transmitTimer);
    window.clearTimeout(loadingPageTimer);
    window.clearTimeout(startNotificationTimer);
    window.clearTimeout(commandRequestTimer);
    window.clearTimeout(connectionTimer);
    window.clearTimeout(autoUpdateLighting);
    window.clearTimeout(autoUpdateWater);
    window.clearTimeout(autoUpdateHeating);
    window.clearTimeout(autoUpdatePower);
    window.clearTimeout(autoUpdateATC);
    window.clearTimeout(autoUpdateRefrigeration);
    window.clearTimeout(autoUpdateAircon);
};

function pageLoadTimers() {
    if (connectionStatus == "BLE") {
        connectionTimer = window.setTimeout(function () { check_bluetooth_connection(); }, connectionTimerValue);
        if (activePage == "atc") {
            autoUpdateATC = window.setTimeout(function () { Get_CAN_Information(AL_KO_ATC) }, 500);
        }
        if (activePage == "lighting") {
            autoUpdateLighting = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, 500);
        }
        else if (activePage == "water") {
            autoUpdateWater = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, 500);
        }
        else if (activePage == "dometicFridge") {
            autoUpdateRefrigeration = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, 500);
        }
        else if (activePage == "dometicAirCon") {
            autoUpdateAircon = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, 500);
        }
        else if (activePage == "trumaACAirCon") {
            autoUpdateAircon = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, 500);
        }
        else if (activePage == "heating") {
            // heating page is only a holding page in case the user gets to this page it will load Can ID 133 only and decide what page to go to dependant upon which heating system is installed.
            autoUpdateHeating = window.setTimeout(function () { Get_CAN_Information(current_options_settings3_from_PSU); }, 500);
        }
        else if (activePage == "fridge") {
            // fridge page is only a holding page in case the user gets to this page it will load Can ID 133 ,91,53 to decide if a fridge is installed and show the correct page.
            autoUpdateRefrigeration = window.setTimeout(function () { Get_CAN_Information(current_options_settings3_from_PSU); }, 500);
        }
        else if (activePage == "aircon") {
            // aircon page is only a holding page in case the user gets to this page it will load Can ID 133 ,91,53 to decide if aircon is installed and show the correct page.
            autoUpdateAircon = window.setTimeout(function () { Get_CAN_Information(current_options_settings3_from_PSU); }, 500);
        }
        else if (activePage == "heating_Alde") {
            autoUpdateHeating = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, 500);
        }
        else if (activePage == "heating_Truma") {
            autoUpdateHeating = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, 500);
        }
        else if (activePage == "heating_Whale") {
            autoUpdateHeating = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, 500);
        }
        else if (activePage == "power") {
            if (LiveUpdate == 0) {
                autoUpdatePower = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, 500);
            } else {    // Live Updates are active and refresh data much more quickly.
                autoUpdatePower = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, 500);
            }
        } else {    // We have connected via a non updated page so update values on connection only. This will load once and then not reset any timers.
            firstload = "true";
            //autoUpdatePower = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, 500);
        }
    };
    // If we are not connected to BLE do nothing as no other page is auto updated.
};

function restartTimers() {
    if (connectionStatus == "BLE") {
        connectionTimer = window.setTimeout(function () { check_bluetooth_connection(); }, connectionTimerValue);
        if (activePage == "atc") {
            autoUpdateATC = window.setTimeout(function () { Get_CAN_Information(AL_KO_ATC) }, atcPageTimerValue);
        }
        if (activePage == "lighting") {
            autoUpdateLighting = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, lightPageTimerValue);
        };
        if (activePage == "water") {
            autoUpdateWater = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, waterPageTimerValue);
        };
        if (activePage == "dometicFridge") {
            autoUpdateRefrigeration = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, refrigerationTimerValue);
        }
        if (activePage == "dometicAirCon") {
            autoUpdateAircon = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, AirconTimerValue);
        }
        if (activePage == "heating") {
            // If for some reason heating does not load can id133 we just keep trying to get the heater fitted details. try 1500 milliseconds.
            autoUpdateHeating = window.setTimeout(function () { Get_CAN_Information(current_options_settings3_from_PSU); }, 1500);
        };
        if (activePage == "fridge") {
            // If for any reason we fail to decide if a fridge is fitted we keep trying on short timer value.
            autoUpdateRefrigeration = window.setTimeout(function () { Get_CAN_Information(current_options_settings3_from_PSU); }, 1500);
        };
        if (activePage == "aircon") {
            // If for any reason we fail to decide if a fridge is fitted we keep trying on short timer value.
            autoUpdateAircon = window.setTimeout(function () { Get_CAN_Information(current_options_settings3_from_PSU); }, 1500);
        };
        if (activePage == "heating_Alde") {
            autoUpdateHeating = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, heatingPageTimerValue);
        };
        if (activePage == "heating_Truma") {
            autoUpdateHeating = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, heatingPageTimerValue);
        };
        if (activePage == "heating_Whale") {
            autoUpdateHeating = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, heatingPageTimerValue);
        };
        if (activePage == "power") {
            if (LiveUpdate == 0) {
                autoUpdatePower = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, powerPageTimerValue);
            } else {    // Live Updates are active and refresh data much more quickly.
                autoUpdatePower = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, powerPageLiveUpdateTimerValue);
            }
        };
    };
};

