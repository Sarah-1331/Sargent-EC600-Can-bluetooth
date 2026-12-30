// For an introduction to the Blank template, see the following documentation:
// http://go.microsoft.com/fwlink/?LinkID=397704
// To debug code on page load in Ripple or on Android devices/emulators: launch your app, set breakpoints, 
// and then run "window.location.reload()" in the JavaScript Console.
firstloadview = "true";
AppVersionNo = "";
hasEverConnected = "no";
debug = "off";   // on/off used to turn off debug messages
devicePlatform = "nk";  // variable used to identify what platform the software is running 
osVersion = "nk"; // Variable used to identify what operating system number is running on the platform.
deviceModel = "nk"; // Holds name of device.
preConnectTimer = 0;  // Length of delay for connection on KitKat
afterConnectTimer = 0;  // Length of delay for connection on KitKat
loadingPageTimer = 0;
commandRequestTimer = 0;
startNotificationTimer = 0;
transmitTimer = 0; // Timer for ensuring messages do not time out.
connectionTimer = 0;    // Timer for checking connection status
sleeptime = 0;  // Timer to delay App to enable capturing of Bluetooth messages, timing is different on IOS to Android.
transmitTimerValue = 5000;  // Max Length of delay in between sending message and receiving confirmation
ButtonResponseSetting = 2;  // Set to 2 for quicker response button presses do not request update, set to 1 for update prior to button press.
scanTimer = 2; // how long we search for devices in seconds
inActivityTimerValue = 600000; // 10 minute inactivity timer.

(function () {
    //"use strict";
    document.addEventListener('deviceready', onDeviceReady.bind(this), false);

    function onDeviceReady() {
        deviceModel = device.model;           // Get Device Name to help identify issues.
        osVersion = device.version;         // Identify Operating System revision to help set timer delays on BLE.
        devicePlatform = device.platform;  // Identify what Platform Android/ios we are running on.

        if (devicePlatform == "Android") {
            StatusBar.hide(); // Android does not keep status bar displayed.
            sleeptime = 25;
            preConnectTimer = 250;
            afterConnectTimer = 250;
        }

        else if (devicePlatform == "iOS") {
            StatusBar.show();
            sleeptime = 50; // iOS requires delay or fails to receive messages back from unit (Still could be tested further to go below 25 milliseconds) 12/06/15.
            preConnectTimer = 250;
            afterConnectTimer = 250;
        };

        // Show/Hide Pages dependant upon previous load settings.
        // Preload Heating Page into DOM if we know what type of heater it is.
        if (debug == "off") { // Pre fetching pages into DOM causes debugger to fall over so in debug mode heating pages not loaded into DOM.
            // Heating Specific
            StoredHeaterType = window.localStorage.getItem("HeatingType");
            if ((StoredHeaterType != null) && (StoredHeaterType != "")) {
                if (StoredHeaterType == 0) {
                    $("#heatingPageLink").attr("href", "#heating");
                } else if (StoredHeaterType == 1) {
                    $("#heatingPageLink").attr("href", "#heating_Alde");
                    $.mobile.loadPage("#heating_Alde", { showLoadMsg: false });
                } else if (StoredHeaterType == 2) {
                    $("#heatingPageLink").attr("href", "#heating_Truma");
                    $.mobile.loadPage("#heating_Truma", { showLoadMsg: false });
                } else if (StoredHeaterType == 3) {
                    $("#heatingPageLink").attr("href", "#heating_Whale");
                    $.mobile.loadPage("#heating_Whale", { showLoadMsg: false });
                }
            }
        }

        // Fridge Specific
        StoredFridgeType = window.localStorage.getItem("FridgeType");
        if ((StoredFridgeType != null) && (StoredFridgeType != "")) {
            if (StoredFridgeType == 0) { // No Fridge Installed
                $("#fridgePageLink").attr("href", "#fridge");
            } else if (StoredFridgeType == 1) { // Dometic1
                $("#fridgePageLink").attr("href", "#dometicFridge");
            } else if (StoredFridgeType == 2) { // Dometic2
                $("#fridgePageLink").attr("href", "#dometicFridge");
            } else if (StoredFridgeType == 3) { // Thetford - Not added yet 2018 so go to holding Page.
                $("#fridgePageLink").attr("href", "#fridge");
            }
        }

        // Aircon Specific
        StoredAirConType = window.localStorage.getItem("AirConType");
        if ((StoredAirConType != null) && (StoredAirConType != "")) {
            if (StoredAirConType == 0) { // No Aircon Installed
                $("#airconPageLink").attr("href", "#aircon");
            } else if (StoredAirConType == 1) { // Truma - Not added yet for 2018 so go to holding Page.
                //$("#airconPageLink").attr("href", "#aircon");
                $("#airconPageLink").attr("href", "#trumaACAirCon");
            } else if (StoredAirConType == 2) { // Dometic
                $("#airconPageLink").attr("href", "#dometicAirCon");
            }
        }
        // ATC Specific
        $("#atcIndexButton").hide(); // will only appear once we connect to bluetooth and confirm ATC is installed.
        // End of Page specific controls.


        AppVersionNo = AppVersion.version; // AppVersion Plugin for IOS and ANDROID Only will pull through App Version Number from Build.
        document.addEventListener("backbutton", onBackButtonTapped, false);
        document.body.style.minHeight = document.body.clientHeight + 'px'; // supposed to stop android keyboard overlaying input boxes.

        setTimeout(function () {
            navigator.splashscreen.hide();
        }, 50);
        // Handle the Cordova pause and resume events
        document.addEventListener('pause', onPause.bind(this), false);
        document.addEventListener('resume', onResume.bind(this), false);
    };

    function onPause() {
        activePage = $.mobile.activePage.attr('id')
        if (activePage != "atc") {
            // We only try to keep any form of connection when on the AL-KO (ATC) all other pages we need to close connection.
            $('#disconnectButton').click();
            hasEverConnected = "no";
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
    };

    function onResume() {
        activePage = $.mobile.activePage.attr('id')
        if (activePage != "atc") {
            // We only try to keep any form of connection when on the AL-KO (ATC) all other pages we need to close connection.
            $('#disconnectButton').click();
            hasEverConnected = "no";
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
    };

})();

function onBackButtonTapped(e) {
    if ($.mobile.activePage.attr('id') == 'home') {
        navigator.app.exitApp();
    }
    else {
        $.mobile.back();
    }
};
