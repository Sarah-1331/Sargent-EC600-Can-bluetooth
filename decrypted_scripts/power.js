// Controls and functions for Power Page


// On Pagecreate as we need elements created and in the DOM before we can manipulate them. Otherwise fails.

$("#power").on("pagecreate", function (event) {
    create_power_sliders();
    refreshpowersliders();
    powerButtonsDisableEnable();
    updatepowerswitches();
});

function powerButtonsDisableEnable() {
    if (power == 1) {   // if Power is switched on to control panel then do the following
        if (LiveUpdate == 0) {
            if (transmitStatus == 0) {
                $("#powerselectorswitch").removeClass('ui-disabled');
                $("#ACLimiterselectorswitch").removeClass('ui-disabled');
                $("#Leisureselectorswitch").removeClass('ui-disabled');
                $("#Vehicleselectorswitch").removeClass('ui-disabled');
                $("#liveupdateselectorswitch").removeClass('ui-disabled');
            }
            else if (transmitStatus > 0) {
                $("#powerselectorswitch").addClass('ui-disabled');
                $("#Leisureselectorswitch").addClass('ui-disabled');
                $("#Vehicleselectorswitch").addClass('ui-disabled');
                $("#ACLimiterselectorswitch").addClass('ui-disabled');
                $("#liveupdateselectorswitch").addClass('ui-disabled');
            };
        } else {    // Disable all buttons on power page to allow live updates to run.
            $("#powerselectorswitch").addClass('ui-disabled');
            $("#Leisureselectorswitch").addClass('ui-disabled');
            $("#Vehicleselectorswitch").addClass('ui-disabled');
            $("#ACLimiterselectorswitch").addClass('ui-disabled');
        }
    }
    else if (power == 0) {  // If Power is switched off then do this.
        if (LiveUpdate == 0) {
            if (transmitStatus == 0) {
                $("#powerselectorswitch").removeClass('ui-disabled');
                $("#Leisureselectorswitch").addClass('ui-disabled');
                $("#Vehicleselectorswitch").addClass('ui-disabled');
                $("#ACLimiterselectorswitch").addClass('ui-disabled');
                $("#liveupdateselectorswitch").addClass('ui-disabled');
            }
            else if (transmitStatus > 0) {
                $("#powerselectorswitch").addClass('ui-disabled');
                $("#Leisureselectorswitch").addClass('ui-disabled');
                $("#Vehicleselectorswitch").addClass('ui-disabled');
                $("#ACLimiterselectorswitch").addClass('ui-disabled');
                $("#liveupdateselectorswitch").addClass('ui-disabled');
            };
        } else {    // Disable all buttons on power page to allow live updates to run.
            // Switch off LiveUpdates
            LiveUpdate = 0;
            //closeTimers();
            //updatepowerswitches();
            //restartTimers();
            $("#powerselectorswitch").removeClass('ui-disabled');
            $("#Leisureselectorswitch").addClass('ui-disabled');
            $("#Vehicleselectorswitch").addClass('ui-disabled');
            $("#ACLimiterselectorswitch").addClass('ui-disabled');
            $("#liveupdateselectorswitch").addClass('ui-disabled');
        }
    }
};

function updatepowerswitches() {
    if (power == 0) {
        $(".powerselectorswitch").attr('src', "images/power/power_supply_off_controlpanel.png");
    } else {
        $(".powerselectorswitch").attr('src', "images/power/power_supply_on_controlpanel.png");
    };
    if (battSel == 0) {
        $(".Leisureselectorswitch").attr('src', "images/power/power_supply_on_leisure.png");
        $(".Vehicleselectorswitch").attr('src', "images/power/power_supply_off_vehicle.png");
    } else {
        $(".Leisureselectorswitch").attr('src', "images/power/power_supply_off_leisure.png");
        $(".Vehicleselectorswitch").attr('src', "images/power/power_supply_on_vehicle.png");
    };
    if (ACLimit < 5) {
        $(".ACLimiterselectorswitch").attr('src', "images/power/power_supply_off_AClimiter.png");
    } else {
        $(".ACLimiterselectorswitch").attr('src', "images/power/power_supply_on_AClimiter.png");
    };

    if (solOn == 0) {
        $("#solar_status").html("Solar charging is not active");
    } else {
        if (solState == 0) {
            $("#solar_status").html("Solar is charging Leisure Battery");
        } else {
            $("#solar_status").html("Solar is charging Vehicle Battery");
        };
    };
    if (mains == 0) {
        $("#mains_status").html("Mains supply not connected.");
    } else {
        if (battSel == 0) {
            $("#mains_status").html("Mains is charging Leisure Battery");
        } else {
            $("#mains_status").html("Mains is charging Vehicle Battery");
        };
    };
    if (LiveUpdate == 0) {
        $(".liveupdateselectorswitch").attr('src', "images/power/power_supply_off_live_update.png");
    } else {
        $(".liveupdateselectorswitch").attr('src', "images/power/power_supply_on_live_update.png");
    };
};

function ACLimiterStart() {
    ACLimit = $("#AC_Limiter_Range").val();  // Set ACLimit value to range picker ready to write to ID11
    transmitStatus = transmitID11SwitchPress;
    updatepowerswitches();
    $("#ACLimiterPopupDialog").popup("close");
    powerButtonsDisableEnable();
    closeTimers();
    commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11PressLevels, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
};

function ACLimiterFinish() {
    ACLimit = 4;        // Set ACLimit value to 4 to switch off via ID11
    transmitStatus = transmitID11SwitchPress;
    updatepowerswitches();
    powerButtonsDisableEnable();
    closeTimers();
    commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11PressLevels, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
};

function ACLimiterSelector() {
    if (transmitStatus > 0) {
        // do nothing ??
    } else {
        if (ACLimit == 4) {
            $("#ACLimiterPopupDialog").popup("open");

        } else {
            ACLimiterFinish();
        };
    };
}

function LiveUpdateSelector() {
        if (LiveUpdate == 0) {
            LiveUpdate = 1;
        }
        else {
            LiveUpdate = 0;
        };
        closeTimers();
        updatepowerswitches();
        powerButtonsDisableEnable();
        restartTimers();
    };

function PowerSelector() {
    if (transmitStatus > 0) {
        // do nothing
    } else {
        if (power == 0) {
            power = 1;
        }
        else {
            power = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updatepowerswitches();
        powerButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressPowerOnOff, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
}

function LeisureSelector() {
    if (transmitStatus > 0) {

    } else {
        if (battSel == 0) {
            battSel = 1;
        }
        else {
            battSel = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updatepowerswitches();
        powerButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressBatterySelect, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
}

function VehicleSelector() {
    if (transmitStatus > 0) {

    } else {
        if (battSel == 0) {
            battSel = 1;
        }
        else {
            battSel = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updatepowerswitches();
        powerButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressBatterySelect, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
}

function refreshpowersliders() {
    leisureBatteryLevelSlider.update({
        from: LBattV,
    });
    vehicleBatteryLevelSlider.update({
        from: VBattV,
    });
    solarCurrentLevelSlider.update({
        from: solAmp,
    });
    mainsCurrentLevelSlider.update({
        from: ACAmps,
    });
    if (battAState == 0) {
        // if there is a drain on the battery then convert battAmp to negative number
        battAmp = battAmp * -1;
    };
    selectedBatteryLevelSlider.update({
        from: battAmp,
    });
};

