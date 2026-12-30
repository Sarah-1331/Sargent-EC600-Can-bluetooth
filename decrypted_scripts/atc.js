// Controls and functions for ATC Page
atcbutton = 0;
atcvehicle = 0;
atcDisableNotifications = 1;
atcNotificationActive = 0;
atcPreviousStatusLED = 0;

// Atc Recording Variables for current and total history.
atcTotalInterventions = 0;
atcCurrentInterventions = 0;
atcTotalEvents = 0;
atcCurrentEvents = 0;
atcTotalErrors = 0;
atcCurrentErrors = 0;
atcCurrentDuration = 0;
atcTotalDuration = 0;

$("#atc").on("pagecreate", function (event) {
    updateAtcView();
    cordova.plugins.notification.local.registerPermission(function (granted) { });
});

function updateAtcView() {
    if (AtcStatusLED == 0) {
        $(".atcbutton").attr('src', "images/AL-KO/atc_status_0.png");
        $(".atcbutton").removeClass("css3-blink");
    };
    if (AtcStatusLED == 1) {
        $(".atcbutton").attr('src', "images/AL-KO/atc_status_1.png");
        $(".atcbutton").removeClass("css3-blink");
    };
    if (AtcStatusLED == 2) {
        $(".atcbutton").attr('src', "images/AL-KO/atc_status_2.png");
        $(".atcbutton").addClass("css3-blink");
    };
    if (AtcStatusLED == 3) {
        $(".atcbutton").attr('src', "images/AL-KO/atc_status_3.png");
        $(".atcbutton").removeClass("css3-blink");
    };
    if (AtcStatusLED == 4) {
        $(".atcbutton").attr('src', "images/AL-KO/atc_status_3.png");
        $(".atcbutton").addClass("css3-blink");
    };
    if (AtcStatusLED == 5) {
        $(".atcbutton").attr('src', "images/AL-KO/atc_status_5.png");
        $(".atcbutton").addClass("css3-blink");
    };
    if (AtcStatusLED == 6) {
        $(".atcbutton").attr('src', "images/AL-KO/atc_status_6.png");
        $(".atcbutton").addClass("css3-blink");
    };
    if (AtcStatusLED == 7) {
        $(".atcbutton").attr('src', "images/AL-KO/atc_status_7.png");
        $(".atcbutton").removeClass("css3-blink");
    };
    if (AtcActuatorStatus == 0) {
        $(".atcvehiclepicture").attr('src', "images/AL-KO/alko-0.png");
    };
    if (AtcActuatorStatus == 1) {
        $(".atcvehiclepicture").attr('src', "images/AL-KO/alko-1.png");
    };
    if (AtcActuatorStatus == 2) {
        $(".atcvehiclepicture").attr('src', "images/AL-KO/alko-2.png");
    };
    if (AtcActuatorStatus == 3) {
        $(".atcvehiclepicture").attr('src', "images/AL-KO/alko-3.png");
    };
    if (AtcActuatorStatus == 4) {
        $(".atcvehiclepicture").attr('src', "images/AL-KO/alko-4.png");
    };
    if (AtcActuatorStatus == 5) {
        $(".atcvehiclepicture").attr('src', "images/AL-KO/alko-5.png");
    };
    if (AtcActuatorStatus == 6) {
        $(".atcvehiclepicture").attr('src', "images/AL-KO/alko-6.png");
    };
    if (atcDisableNotifications == 1) {
        $(".AtcNotificationToggle").attr('src', "images/AL-KO/alerts_active_button.png");
    } else {
        $(".AtcNotificationToggle").attr('src', "images/AL-KO/alerts_inactive_button.png");
    }
}

function updateAtcData() { // Andy remove CODE HERE before release - This will not work as previousStatus is set prior to current. index.js DEBUG IS SET TO ON
    atcHistoryUpdate();
    if (atcDisableNotifications == 1) {  // Check that Notifications are allowed, if so then run notification update.
        AtcNotificationUpdate();
    }
    atcPreviousStatusLED = AtcStatusLED; // We store the current status so we can check easily for changes of status for measuring new errors etc.
}

function atcHistoryUpdate() {
    if (connectionStatus == "BLE") { // we only update these functions if we are connected to bluetooth
        var timeNow = Date.now(); // in milliseconds.
        var timeDifference = timeNow - atcTimeCheck; // Return how many milliseconds have passed since last update.
        atcTimeCheck = Date.now(); //Set atcTimeCheck to current time so we are always just adding on in milliseconds.
        atcCurrentDuration = atcCurrentDuration + timeDifference;
        atcTotalDuration = atcTotalDuration + timeDifference;

        window.localStorage.setItem("atcCurrentDuration", atcCurrentDuration);
        window.localStorage.setItem("atcTotalDuration", atcTotalDuration);
        if (atcPreviousStatusLED != AtcStatusLED) { // If the previously stored status is not equal to the current status it is a new Status.
            if ((AtcStatusLED == 3) || (AtcStatusLED == 4)) {// If it is an error
                atcTotalErrors++;
                atcCurrentErrors++;
                window.localStorage.setItem("atcCurrentErrors", atcCurrentErrors);
                window.localStorage.setItem("atcTotalErrors", atcTotalErrors);
            } else if (AtcStatusLED == 5) { // ATC is active and caravan is swaying store the Event.
                atcTotalEvents++;
                atcCurrentEvents++;
                window.localStorage.setItem("atcCurrentEvents", atcCurrentEvents);
                window.localStorage.setItem("atcTotalEvents", atcTotalEvents);
            } else if (AtcStatusLED == 7) {
                atcTotalInterventions++;
                atcCurrentInterventions++;
                window.localStorage.setItem("atcCurrentInterventions", atcCurrentInterventions);
                window.localStorage.setItem("atcTotalInterventions", atcTotalInterventions);
            }
        }
    } else { // not connected so nothing to do.
        // do nothing.
    }
};

function AtcNotificationUpdate() {
    if (atcPreviousStatusLED != AtcStatusLED) { // If the previously stored status is not equal to the current status it is a new Status.
        if ((AtcStatusLED == 3) || (AtcStatusLED == 4)) {
            if (atcNotificationActive == 0) { // Check if an alert is already active
                atcNotificationActive = 1;
                if (devicePlatform == "Android") {
                    cordova.plugins.notification.local.schedule({
                        id: 1,
                        title: 'Swift Command ATC WARNING',
                        text: 'AL-KO System Error.',
                        //at: _5_sec_from_now,
                        sound: 'file://Sounds/AtcWarning.mp3',
                        //badge: 12,
                        icon: 'res://icon',
                        smallIcon: 'res://ic_popup_sync',
                        led: "ff0000"
                    });
                }
                else
                { // ios
                    cordova.plugins.notification.local.schedule({
                        id: 1,
                        title: 'Swift Command ATC WARNING',
                        text: 'AL-KO System Error.',
                        sound: 'file://AtcWarning.m4a',
                    });
                }
            } else { //if an alert is already active we do nothing as user does not require updating, if they missed the first alert nothing to do.
                // Do Nothing !!
            };
        } else { // Current Status is not an error so check if we need to clear alerts
            if (atcNotificationActive == 1) { // Do we have an active alert and if so Clear it.
                atcNotificationActive = 0;
                cordova.plugins.notification.local.clear(1);
            } else {
                // No Active Alert so nothing to do carry on as normal.
            }
        }
    } else
    { // For debugging and testing ATC alerts only.
        if (debug == "on") {
            cordova.plugins.notification.local.schedule({
                id: 2,
                title: 'Swift Command ATC WARNING',
                text: 'AL-KO System Error.',
                sound: 'file://AtcWarning.m4a',
            });
        }
    }
}

function ToggleAtcNotification() {
    // First thing to do is to clear any Active Notifications.
    if (atcNotificationActive == 1) { // Do we have an active alert and if so Clear it.
        atcNotificationActive = 0;
        cordova.plugins.notification.local.clear(1);
    } else {
        // No Active Alert so nothing to do carry on as normal.
    }
    // Now switch Current active/inactive state of notifications.
    if (atcDisableNotifications == 0) {
        atcDisableNotifications = 1;
        $(".AtcNotificationToggle").attr('src', "images/AL-KO/alerts_active_button.png");
    } else {
        atcDisableNotifications = 0;
        $(".AtcNotificationToggle").attr('src', "images/AL-KO/alerts_inactive_button.png");
    }
}

// ATC Images Swap for Testing only - uncomment button on HTML INDEX under ATC Page.

//function AtcImageSwap() {
//    AtcStatusLED = AtcStatusLED + 1;
//    if (AtcStatusLED == 8) {
//        AtcStatusLED = 1;
//    };
//    AtcActuatorStatus = AtcActuatorStatus + 1;
//    if (AtcActuatorStatus == 7) {
//        AtcActuatorStatus = 0;
//    };
//    updateAtcView();
//    updateAtcData();
//}

function alkoPopUpCreateData()
{
    var date = new Date(parseFloat(atcCurrentDuration));
    var str = '';
    var tempDays = date.getUTCDate() - 1;
    if (tempDays > 0) { str += tempDays + "d, " };
    var tempHours = date.getUTCHours();
    if ((tempHours > 0) || (tempDays > 0)) { str += tempHours + "h, " };
    str += date.getUTCMinutes() + "m, ";
    str += date.getUTCSeconds() + "s";
    $("#atcCurrentEvents").text("Events: " + atcCurrentEvents);
    $("#atcCurrentInterventions").text("Interventions: " + atcCurrentInterventions);
    $("#atcCurrentErrors").text("Errors: " + atcCurrentErrors);
    $("#atcCurrentDuration").text("Duration: " + str);
    $("#atcCurrentVoltage").text("Voltage: " + AtcVoltage + "V");

    var date = new Date(parseFloat(atcTotalDuration));
    var str = '';
    var tempDays = date.getUTCDate() - 1;
    if (tempDays > 0) { str += tempDays + "d, " };
    var tempHours = date.getUTCHours();
    if ((tempHours > 0) || (tempDays > 0)) { str += tempHours + "h, " };
    str += date.getUTCMinutes() + "m, ";
    str += date.getUTCSeconds() + "s";
    $("#atcTotalEvents").text("Total Events: " + atcTotalEvents);
    $("#atcTotalInterventions").text("Total Interventions: " + atcTotalInterventions);
    $("#atcTotalErrors").text("Total Errors: " + atcTotalErrors);
    $("#atcTotalDuration").text("Total duration: " + str);
}

function alkoPopUpOpen() {
    alkoPopUpCreateData();
        $("#ALKOPopupDialog").popup("open");
    }

function atcClearCurrentHistory() {
    atcCurrentDuration = 0;
    atcCurrentErrors= 0;
    atcCurrentEvents = 0;
    atcCurrentInterventions = 0;
    window.localStorage.setItem("atcCurrentDuration", atcCurrentDuration);
    window.localStorage.setItem("atcCurrentErrors", atcCurrentErrors);
    window.localStorage.setItem("atcCurrentEvents", atcCurrentEvents);
    window.localStorage.setItem("atcCurrentInterventions", atcCurrentInterventions);
    atcTimeCheck = Date.now(); // Reset update timer.
    alkoPopUpCreateData();
}


function atcClearAllHistory() {
    atcTotalDuration = 0;
    atcTotalErrors = 0;
    atcTotalEvents = 0;
    atcTotalInterventions = 0;
    window.localStorage.setItem("atcTotalDuration", atcTotalDuration);
    window.localStorage.setItem("atcTotalErrors", atcTotalErrors);
    window.localStorage.setItem("atcTotalEvents", atcTotalEvents);
    window.localStorage.setItem("atcTotalInterventions", atcTotalInterventions);
    atcClearCurrentHistory();// clear current history which also resets timecheck.
    alkoPopUpCreateData();
}


