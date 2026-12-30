//
//
//
//
//
RAtransmitTimer = 0;
RAloadingPageTimer = 0;
RAstartNotificationTimer = 0;
RAcommandRequestTimer = 0;
RAtransmitTimerValue = 16000;
RAlightPageTimerValue = 9500; // Length of delay in between updates on lighting page in MS

RAwaterPageTimerValue = 9500; // Length of delay in between updates on lighting page in MS
//RAwaterPageTimerValue = 9500; // Length of delay in between updates on lighting page in MS

RAheatingPageTimerValue = 9500; // Length of delay in between updates on lighting page in MS
RApowerPageTimerValue = 9500; // Length of delay in between updates on lighting page in MS
RApowerPageRALiveUpdateTimerValue = 1000; // Length of delay in between updates on lighting page in MS

RAtransmitTimer = 0;

function RAcloseTimers() {
    window.clearTimeout(RAtransmitTimer);
    window.clearTimeout(RAloadingPageTimer);
    window.clearTimeout(RAstartNotificationTimer);
    window.clearTimeout(RAcommandRequestTimer);
};



function RArestartTimers() {
    // Not sure if this will be required for full web module so not deleting the module just commenting it out.
    /*
    if (RAconnectionStatus == "BLE") {
        connectionTimer = window.setTimeout(function () { check_bluetooth_connection(); }, connectionTimerValue);
        if (activePage == "lighting") {
            autoUpdateLighting = window.setTimeout(function () { RAwrite_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, RAlightPageTimerValue);
        };
        if (activePage == "water") {
            autoUpdateWater = window.setTimeout(function () { RAwrite_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, RAwaterPageTimerValue);
        };
        if (activePage == "heating") {
            autoUpdateHeating = window.setTimeout(function () { RAwrite_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, RAheatingPageTimerValue);
        };
        if (activePage == "RApower") {
            if (RALiveUpdate == 0) {
                autoUpdateRApower = window.setTimeout(function () { RAwrite_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, RApowerPageTimerValue);
            } else {    // Live Updates are active and refresh data much more quickly.
                autoUpdateRApower = window.setTimeout(function () { RAwrite_to_CAN_CP_switches(ID11pressSendBulkData, 4) }, RApowerPageRALiveUpdateTimerValue);
            }
        };
    };*/
};

