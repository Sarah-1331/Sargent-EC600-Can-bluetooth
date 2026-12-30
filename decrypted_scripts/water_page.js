// Controls and functions for Water Page
// Wait for DOM to update then refresh sliders and hide/show comments as per data loaded

$("#water").on('pagecreate', function () {
    create_water_sliders();
    load_internal_external_temp("Water","int_temp", "int_humidity", "ext_temp");
    waterButtonsDisableEnable();
    updatewaterswitches();
    refreshwatersliders();
});

function waterButtonsDisableEnable() {      // DEBUG this section can be improved - transmit status can be duplicated and placed within each tanks statement to speed up a little.
    if (power == 1) {       // If Power is switched on the carry on as normal.
        if (transmitStatus == 0) {
            $("#pumpswitch").removeClass('ui-disabled');
            $("#tankfillheaterswitch").removeClass('ui-disabled');
            $("#waterwarningswitch").removeClass('ui-disabled');
        }
        else if (transmitStatus > 0) {
            $("#pumpswitch").addClass('ui-disabled');
            $("#tankfillheaterswitch").addClass('ui-disabled');
            $("#waterwarningswitch").addClass('ui-disabled');
        };

        if (tanks == 0) {
            // hide all water tank features - no tanks fitted
            $(".freshWaterLevel").hide();
            $(".wasteWaterLevel").hide();
            $("#waterwarningswitch").addClass('ui-disabled');
            $("#tankfillheaterswitch").addClass('ui-disabled');

        } else if (tanks == 1) {
            // hide waste tank features - no waste tank fitted
            $(".freshWaterLevel").show();
            $(".wasteWaterLevel").hide();
            if (transmitStatus == 0) {
                $("#waterwarningswitch").removeClass('ui-disabled');
                $("#tankfillheaterswitch").removeClass('ui-disabled');
            }
        } else if (tanks == 2) {
            // hide fresh tank features - no fresh tank fitted
            $(".freshWaterLevel").hide();
            $(".wasteWaterLevel").show();
            if (transmitStatus == 0) {
                $("#waterwarningswitch").removeClass('ui-disabled');
                $("#tankfillheaterswitch").removeClass('ui-disabled');
            }
        } else if (tanks == 3) {
            $(".freshWaterLevel").show();
            $(".wasteWaterLevel").show();
            if (transmitStatus == 0) {
                $("#waterwarningswitch").removeClass('ui-disabled');
                $("#tankfillheaterswitch").removeClass('ui-disabled');
            }
        }
        if (vehicleType == 1) {
            if (THeaters == 0) {
                $("#tankfillheaterswitch").addClass('ui-disabled');
            } else if (THeaters == 1) {
                if (transmitStatus == 0) {
                    $("#tankfillheaterswitch").removeClass('ui-disabled');
                }
            }
        };
    }
    else if (power == 0) {      // Power is switched off disable all elements which will not function with control panel off.
        $("#pumpswitch").addClass('ui-disabled');
        $("#tankfillheaterswitch").addClass('ui-disabled');
        $("#waterwarningswitch").addClass('ui-disabled');
    };
};

function updatewaterswitches() {
    if (pump == 0) {
        $(".pumpswitch").attr('src', "images/water/water_switch_off_pump.png");
    } else {
        $(".pumpswitch").attr('src', "images/water/water_switch_on_pump.png");
    };
    if (vehicleType == 0) {       // vehicle type = Caravan set switch pictures to Tank Fill
        document.getElementById("tankfillheatertext").innerHTML = "Tank Fill";
        if (fill_heaters == 0) {
            $(".tankfillheaterswitch").attr('src', "images/water/water_switch_off_tankfill.png");
        } else {
            $(".tankfillheaterswitch").attr('src', "images/water/water_switch_on_tankfill.png");
        };
    } 
    else if (vehicleType == 1) {    // vehicle type = Motorhome set switch pictures to Tank Heaters
        document.getElementById("tankfillheatertext").innerHTML = "Tank Heat";
        if (fill_heaters == 0) {
            $(".tankfillheaterswitch").attr('src', "images/water/water_switch_off_tankheater.png");
        } else {
            $(".tankfillheaterswitch").attr('src', "images/water/water_switch_on_tankheater.png");
        };
    }
    if (WAlarm == 0) {
        $(".waterwarningswitch").attr('src', "images/water/water_switch_off_alert.png");
    } else {
        $(".waterwarningswitch").attr('src', "images/water/water_switch_on_alert.png");
    };
};

function pumpSwitchControl() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (pump == 0) {
            pump = 1;
        } else {
            pump = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updatewaterswitches();
        waterButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressPumpOnOff, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };

};

function TankFillHeatersControl() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (fill_heaters == 0) {
            fill_heaters = 1;
        } else {
            fill_heaters = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updatewaterswitches();
        waterButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressTankFill_HeaterOnOff, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };

};

function waterLevelControl() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (WAlarm == 0) {
            WAlarm = 1;
        }
        else {
            WAlarm = 0;
        };
        transmitStatus = transmitWriteToCanIDpdate;
        updatewaterswitches();
        waterButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };

};

function refreshwatersliders() {
    wasteWaterSlider.update({
        from: WWaterL,
    });
    freshWaterSlider.update({
        from: FWaterL,
    });
};
