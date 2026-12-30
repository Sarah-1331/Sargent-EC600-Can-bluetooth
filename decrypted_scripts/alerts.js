// Controls and functions for Tracking Page
var Enable_Global_Alerts = 0;
var Alarm_No_Emails = 0;
var Alarm_No_SMS = 0;
var Frost_No_Emails = 0;
var Frost_No_SMS = 0;
var Frost_Temp = 0;
var Frost_H2O_No_Emails = 0;
var Frost_H2O_No_SMS = 0;
var Frost_H2O_Temp = 0;
var Leisure_No_Emails = 0;
var Leisure_No_SMS = 0;
var Vehicle_No_Emails = 0;
var Vehicle_No_SMS = 0;
var AlertSettingsLoaded = "false";
var buttonPressed;

$("#alerts").on("pagecreate", function (event) {
    alertsButtonsDisableEnable();
    updateAlertSwitches();
});

function alertsPageReset(){
    Enable_Global_Alerts = 0;
    Alarm_No_Emails = 0;
    Alarm_No_SMS = 0;
    Frost_No_Emails = 0;
    Frost_No_SMS = 0;
    Frost_Temp = 0;
    Frost_H2O_No_Emails = 0;
    Frost_H2O_No_SMS = 0;
    Frost_H2O_Temp = 0;
    Leisure_No_Emails = 0;
    Leisure_No_SMS = 0;
    Vehicle_No_Emails = 0;
    Vehicle_No_SMS = 0;
    AlertSettingsLoaded = "false";    
    alertsButtonsDisableEnable();
    updateAlertSwitches();
}

function alertsButtonsDisableEnable() {
    if (AlertSettingsLoaded == "false") {
        $("#globalalertbutton").addClass('ui-disabled');
        $("#vehiclealertbutton").addClass('ui-disabled');
        $("#frostalertbutton").addClass('ui-disabled');
        $("#frostwatertankbutton").addClass('ui-disabled');
        $("#leisurebatterybutton").addClass('ui-disabled');
        $("#vehiclebatterybutton").addClass('ui-disabled');
        $("#savealertsettings").addClass('ui-disabled');
    } else {
        $("#globalalertbutton").removeClass('ui-disabled');
        $("#vehiclealertbutton").removeClass('ui-disabled');
        $("#frostalertbutton").removeClass('ui-disabled');
        $("#frostwatertankbutton").removeClass('ui-disabled');
        $("#leisurebatterybutton").removeClass('ui-disabled');
        $("#vehiclebatterybutton").removeClass('ui-disabled');
        $("#savealertsettings").removeClass('ui-disabled');
    }
};

function updateButtonSmsEmailTempValue() {
    $("#vehiclealerttext").html('<img  style="vertical-align:middle" src="images/alarms/icon-email.png" />&nbsp;' + Alarm_No_Emails + '&nbsp;&nbsp;<img  style="vertical-align:middle" src="images/alarms/SMS.png" />&nbsp;' + Alarm_No_SMS);
    //$("#frostalerttext").html("Emails : " + Frost_No_Emails + "   SMS : " + Frost_No_SMS);
    $("#frostalerttext").html('<img style="vertical-align:middle" src="images/alarms/icon-email.png" />&nbsp;' + Frost_No_Emails + '&nbsp;&nbsp;<img style="vertical-align:middle" src="images/alarms/SMS.png" />&nbsp;' + Frost_No_SMS + '&nbsp;&nbsp;<img style="vertical-align:middle" src="images/alarms/temperature.png" /' + Frost_Temp + '&deg;C');
    //$("#frostalerttemptext").html("Temp : " + Frost_Temp);
    //$("#watertankalerttext").html("Emails : " + Frost_H2O_No_Emails + "   SMS : " + Frost_H2O_No_SMS);
    $("#watertankalerttext").html('<img style="vertical-align:middle" src="images/alarms/icon-email.png" />&nbsp;' + Frost_H2O_No_Emails + '&nbsp;&nbsp;<img style="vertical-align:middle" src="images/alarms/SMS.png" />&nbsp;' + Frost_H2O_No_SMS + '&nbsp;&nbsp;<img style="vertical-align:middle" src="images/alarms/temperature.png" />' + Frost_H2O_Temp + '&deg;C');
    //$("#watertanktemptext").html("Temp : " + Frost_H2O_Temp);
   // $("#leisurealerttext").html("Emails : " + Leisure_No_Emails + "   SMS : " + Leisure_No_SMS);
    $("#leisurealerttext").html('<img style="vertical-align:middle" src="images/alarms/icon-email.png" />&nbsp;' + Leisure_No_Emails + '&nbsp;&nbsp;<img style="vertical-align:middle" src="images/alarms/SMS.png" />&nbsp;' + Leisure_No_SMS);
   // $("#vehiclebatteryalerttext").html("Emails : " + Vehicle_No_Emails + "   SMS : " + Vehicle_No_SMS);
    $("#vehiclebatteryalerttext").html('<img style="vertical-align:middle" src="images/alarms/icon-email.png" />&nbsp;' + Vehicle_No_Emails + '&nbsp;&nbsp;<img style="vertical-align:middle" src="images/alarms/SMS.png" />&nbsp;' + Vehicle_No_SMS);
};

function updateAlertSwitches() {
    if (Enable_Global_Alerts == 0) {
        $(".globalalertbutton").attr('src', "images/alarms/global_alerts_off.png");
        $(".vehiclealertbutton").attr('src', "images/alarms/alarm_armed_off.png");
        $(".frostalertbutton").attr('src', "images/alarms/frost_Alert_off.png");
        $(".frostwatertankbutton").attr('src', "images/alarms/frost_and_water_alert_off.png");
        $(".leisurebatterybutton").attr('src', "images/alarms/Leisure_Voltage_alert_off.png");
        $(".vehiclebatterybutton").attr('src', "images/alarms/Vehicle_Voltage_Alert_off.png");
        $("#globalalertbutton .button_text").html("Alerts Disabled");
        $("#vehiclealertbutton .button_text").html("Alarm alerts disabled.");
        $("#frostalertbutton .button_text").html("Frost alerts disabled.");
        $("#frostwatertankbutton .button_text").html("Tank alerts disabled.");
        $("#leisurebatterybutton .button_text").html("Leisure battery alerts disabled.");
        $("#vehiclebatterybutton .button_text").html("Vehicle battery alerts disabled.");

    } else {
        $(".globalalertbutton").attr('src', "images/alarms/global_alerts_on.png");
        $("#globalalertbutton .button_text").html("Alerts Enabled");
        // if global alerts is on then we can update the other switches.
        if ((Alarm_No_Emails == 0) && (Alarm_No_SMS == 0)) {
            $(".vehiclealertbutton").attr('src', "images/alarms/alarm_armed_off.png");
            $("#vehiclealertbutton .button_text").html("Alarm alerts disabled.");
        } else {
            $(".vehiclealertbutton").attr('src', "images/alarms/alarm_armed_on.png");
            $("#vehiclealertbutton .button_text").html("Alarm alerts enabled.");
        };

        if ((Frost_No_Emails == 0) && (Frost_No_SMS == 0)) {
            $(".frostalertbutton").attr('src', "images/alarms/frost_Alert_off.png");
            $("#frostalertbutton .button_text").html("Frost alerts disabled.");
        } else {
            $(".frostalertbutton").attr('src', "images/alarms/frost_alert_on.png");
            $("#frostalertbutton .button_text").html("Frost alerts enabled.");
        };

        if ((Frost_H2O_No_Emails == 0) && (Frost_H2O_No_SMS == 0)) {
            $(".frostwatertankbutton").attr('src', "images/alarms/frost_and_water_alert_off.png");
            $("#frostwatertankbutton .button_text").html("Tank alerts disabled.");
        } else {
            $(".frostwatertankbutton").attr('src', "images/alarms/frost_and_water_alert_on.png");
            $("#frostwatertankbutton .button_text").html("Tank alerts enabled.");
        };

        if ((Leisure_No_Emails == 0) && (Leisure_No_SMS == 0)) {
            $(".leisurebatterybutton").attr('src', "images/alarms/Leisure_Voltage_alert_off.png");
            $("#leisurebatterybutton .button_text").html("Leisure battery alerts disabled.");
        } else {
            $(".leisurebatterybutton").attr('src', "images/alarms/Leisure_Voltage_alert_on.png");
            $("#leisurebatterybutton .button_text").html("Leisure battery alerts enabled.");
        };

        if ((Vehicle_No_Emails == 0) && (Vehicle_No_SMS == 0)) {
            $(".vehiclebatterybutton").attr('src', "images/alarms/Vehicle_Voltage_Alert_off.png");
            $("#vehiclebatterybutton .button_text").html("Vehicle battery alerts disabled.");
        } else {
            $(".vehiclebatterybutton").attr('src', "images/alarms/Vehicle_Voltage_Alert_on.png");
            $("#vehiclebatterybutton .button_text").html("Vehicle battery alerts enabled.");
        };

    };
    updateButtonSmsEmailTempValue();
};

function loadSettings(title) {
    $("#AlertsPopupDialog .ui-title").html(title); //amend title to be unique for each pop up

    if (buttonPressed != "GlobalAlert") {
        $("#selectListGroup").show();
        emailText.hidden = false;   //show email text
        smsText.hidden = false;   //show sms text
        globalAlertsOn.hidden = true; //hide global alerts message
        globalAlertsOff.hidden = true; //hide global alerts message
    };

    if ((buttonPressed == "VehicleAlert") || (buttonPressed == "LeisureBatteryAlert") || (buttonPressed == "VehiceBatteryAlert")) {
        $("#temperature_setting-button").hide(); //hide Temperature picker
        temperatureText.hidden = true;   //hide temperature text
    }
    else if (buttonPressed != "GlobalAlert") {
        temperatureText.hidden = false;   //show temperature text
        $("#temperature_setting-button").show(); //show Temperature picker
    };

    switch (buttonPressed) {
        case "GlobalAlert":
            if (Enable_Global_Alerts == 0) {
                globalAlertsOn.hidden = true; //hide global alerts message
                globalAlertsOff.hidden = false; //hide global alerts message
            }
            else {
                globalAlertsOn.hidden = false; //hide global alerts message
                globalAlertsOff.hidden = true; //hide global alerts message
            }
            break;
        case "VehicleAlert":
            $("#email_quantity").val(Alarm_No_Emails);
            $("#sms_quantity").val(Alarm_No_SMS);
            $("#email_quantity").selectmenu("refresh", true);
            $("#sms_quantity").selectmenu("refresh", true);
            break;
        case "FrostAlert":
            $("#email_quantity").val(Frost_No_Emails);
            $("#sms_quantity").val(Frost_No_SMS);
            $("#temperature_setting").val(Frost_Temp);
            $("#email_quantity").selectmenu("refresh", true);
            $("#sms_quantity").selectmenu("refresh", true);
            $("#temperature_setting").selectmenu("refresh", true);

            break;
        case "FrostWaterTankAlert":
            $("#email_quantity").val(Frost_H2O_No_Emails);
            $("#sms_quantity").val(Frost_H2O_No_SMS);
            $("#temperature_setting").val(Frost_H2O_Temp);
            $("#email_quantity").selectmenu("refresh", true);
            $("#sms_quantity").selectmenu("refresh", true);
            $("#temperature_setting").selectmenu("refresh", true);
            break;
        case "LeisureBatteryAlert":
            $("#email_quantity").val(Leisure_No_Emails);
            $("#sms_quantity").val(Leisure_No_SMS);
            $("#email_quantity").selectmenu("refresh", true);
            $("#sms_quantity").selectmenu("refresh", true);
            break;
        case "VehiceBatteryAlert":
            $("#email_quantity").val(Vehicle_No_Emails);
            $("#sms_quantity").val(Vehicle_No_SMS);
            $("#email_quantity").selectmenu("refresh", true);
            $("#sms_quantity").selectmenu("refresh", true);
            break;
    };
    $("#AlertsPopupDialog").popup("open");
};

function changeSettings() {
    switch (buttonPressed) {
        case "GlobalAlert":
            if (Enable_Global_Alerts == 0) {
                Enable_Global_Alerts = 1;
            }
            else {
                Enable_Global_Alerts = 0;
            };
            break;
        case "VehicleAlert":
            Alarm_No_Emails = $("#email_quantity").val();
            Alarm_No_SMS = $("#sms_quantity").val();
            break;
        case "FrostAlert":
            Frost_No_Emails = $("#email_quantity").val();
            Frost_No_SMS = $("#sms_quantity").val();
            Frost_Temp = $("#temperature_setting").val();
            break;
        case "FrostWaterTankAlert":
            Frost_H2O_No_Emails = $("#email_quantity").val();
            Frost_H2O_No_SMS = $("#sms_quantity").val();
            Frost_H2O_Temp = $("#temperature_setting").val();
            break;
        case "LeisureBatteryAlert":
            Leisure_No_Emails = $("#email_quantity").val();
            Leisure_No_SMS = $("#sms_quantity").val();
            break;
        case "VehiceBatteryAlert":
            Vehicle_No_Emails = $("#email_quantity").val();
            Vehicle_No_SMS = $("#sms_quantity").val();
            break;
    };
    updateAlertSwitches();
    $("#AlertsPopupDialog").popup("close");
};

function GlobalAlert() {
    buttonPressed = "GlobalAlert";
    emailText.hidden = true;   //hide email text
    smsText.hidden = true;   //hide sms text
    temperatureText.hidden = true;   //hide temperature text
    $("#selectListGroup").hide();
    loadSettings("Global Alerts");
};

function VehicleAlert() {
    buttonPressed = "VehicleAlert";
    loadSettings("Alarm");
};

function FrostAlert() {
    buttonPressed = "FrostAlert";
    loadSettings("Frost");
};

function FrostWaterTankAlert() {
    buttonPressed = "FrostWaterTankAlert";
    loadSettings("Water Tank");
};

function LeisureBatteryAlert() {
    buttonPressed = "LeisureBatteryAlert";;
    loadSettings("Leisure Battery");
};

function VehiceBatteryAlert() {
    buttonPressed = "VehiceBatteryAlert";
    loadSettings("Vehicle Battery");
};

function SaveAllAlertSettings() {
    if ((vanstored == "no") || ((VDAssetID == null) || (VDAssetID == ""))) {
        navigator.notification.alert(
    'Please check your account details and ensure your vehicle is selected on the Accounts Page.',  // message
    alertDismissed,         // callback
    'Swift Command',            // title
    'Done'                  // buttonName
);
        return;
    };
    RAshowdelaytimer("alerts", "Saving Alert Settings...");
    var aID = VDAssetID; // Only looks for users current selected VDAssetID;
    var uriTrackers = 'https://swiftcommand.azurewebsites.net/api/AppRemoteAlerts/SaveAppAlertData';

    uriTrackers = uriTrackers + "/?&ega=" + Enable_Global_Alerts + "&ane=" + Alarm_No_Emails + "&ans=" + Alarm_No_SMS + "&fne=" + Frost_No_Emails +
        "&fns=" + Frost_No_SMS + "&ft=" + Frost_Temp + "&fhne=" + Frost_H2O_No_Emails + "&fhns=" + Frost_H2O_No_SMS + "&fht=" + Frost_H2O_Temp +
        "&lne=" + Leisure_No_Emails + "&lns=" + Leisure_No_SMS + "&vne=" + Vehicle_No_Emails + "&vns=" + Vehicle_No_SMS;

    $.ajax({
        dataType: "json",
        url: uriTrackers,
        headers: { 'Authorization': 'Basic ' + btoa(UDlogin + ':' + UDpassword + ':' + aID) },
        timeout: 16000 //10 second timeout
    })
            .done(function (data) {
                RAhidedelaytimer("alerts");
                var success = data.Success;
                if (success != 1) {
                    navigator.notification.alert(
'Alerts settings failed to save to the Server. Please re-try again.',  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);

                } else {
                    //pop up and display message to confirm data saves successfully
                    navigator.notification.alert(
        'Alerts settings saved successfully',  // message
        alertDismissed,         // callback
        'Swift Command',            // title
        'Done'                  // buttonName
    );
                }
            })
        .fail(function (jqXHR, textStatus, err) {
            RAhidedelaytimer("alerts");
            var notificationMessage = "";
            if (err == "Forbidden") {
                notificationMessage = "Please check your username and password entered.";
            } else {
                notificationMessage = "There was a problem connecting to the remote Server please try again. Please check that you have an active internet connection."
            }
            navigator.notification.alert(
    notificationMessage,  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);
        });
}

function LoadAllAlertSettings() {
    if ((vanstored == "no") || ((VDAssetID == null) || (VDAssetID == ""))) {
        navigator.notification.alert(
    'Please check your account details and ensure your vehicle is selected on the Accounts Page.',  // message
    alertDismissed,         // callback
    'Swift Command',            // title
    'Done'                  // buttonName
);
        return;
    };
    RAshowdelaytimer("alerts", "Fetching Alert Settings...");
    var aID = VDAssetID; // Only looks for users current selected VDAssetID;
    var uriTrackers = 'https://swiftcommand.azurewebsites.net/api/AppRemoteAlerts/GetAlertData';

    uriTrackers = uriTrackers;

    $.ajax({ 
        dataType: "json",
        url: uriTrackers,
        headers: { 'Authorization': 'Basic ' + btoa(UDlogin + ':' + UDpassword + ':' + aID) },
        timeout: 10000 //10 second timeout
    })
            .done(function (data) {
                RAhidedelaytimer("alerts");

                //store loaded data into app variables
                Enable_Global_Alerts = data.Enable_Global_Alerts;
                if (Enable_Global_Alerts == -1) {
                    navigator.notification.alert(
        'There has been a problem downloading the data. Please try again.',  // message
        alertDismissed,         // callback
        'Swift Command',            // title
        'Done'                  // buttonName
        );
                    Enable_Global_Alerts = 0; // Reset back to 0 to show we have no data downloaded.
                    return;
                }
                navigator.notification.alert(
'Alerts Settings loaded successfully.',  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);
                Alarm_No_Emails = data.Alarm_No_Emails;
                Alarm_No_SMS = data.Alarm_No_SMS;
                Frost_No_Emails = data.Frost_No_Emails;
                Frost_No_SMS = data.Frost_No_SMS;
                Frost_Temp = data.Frost_Temp;
                Frost_H2O_No_Emails = data.Frost_H2O_No_Emails;
                Frost_H2O_No_SMS = data.Frost_H2O_No_SMS;
                Frost_H2O_Temp = data.Frost_H2O_Temp;
                Leisure_No_Emails = data.Leisure_No_Emails;
                Leisure_No_SMS = data.Leisure_No_SMS;
                Vehicle_No_Emails = data.Vehicle_No_Emails;
                Vehicle_No_SMS = data.Vehicle_No_SMS;
                //Update switches and view after data load
                AlertSettingsLoaded = "true";
                alertsButtonsDisableEnable();
                updateAlertSwitches();
            })
        .fail(function (jqXHR, textStatus, err) {
            RAhidedelaytimer("alerts");
            var notificationMessage = "";
            if (err == "Forbidden") {
                notificationMessage = "Please check your username and password entered.";
            } else {
                notificationMessage = "There was a problem connecting to the remote Server please try again. Please check that you have an active internet connection."
            }
            navigator.notification.alert(
    notificationMessage,  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);
        });
}