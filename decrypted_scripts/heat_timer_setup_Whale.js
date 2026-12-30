// Load options and setup heat timer switches
// Load preset selected options based on (pretend loaded data).
// All heat timer on click functions are based below.
var switch_number = 4;
var temporarySendBuffer1 = new Uint8Array(MESSAGE_LENGTH);
var temporarySendBuffer2 = new Uint8Array(MESSAGE_LENGTH);
var temporarySendBuffer3 = new Uint8Array(MESSAGE_LENGTH);
var temporarySendBuffer4 = new Uint8Array(MESSAGE_LENGTH);
var temporarySendBuffer5 = new Uint8Array(MESSAGE_LENGTH);
var BoostGas = 0;
var BoostElectric = 0;
// Status Clear Messages
var DCClear = "<br/><b>To Clear:</b> Press heater reset button OR turn the master switch off then on";
var ResetClear = "<br/><b>To Clear:</b> Press heater reset button";
var ResetOnlyClear = "<br/><b>To Clear:</b> Press heater reset button";

var html = ""; // Html required to be global variable to be accessible in create_timers function.

$(document).on("pagecreate", "#heating_Whale", function (event) {
    html = "";
    for (var s = 1; s != switch_number+1; s++) {
        html += '<fieldset data-role="controlgroup" data-type="horizontal">';
        html += '<legend>Timer: ' + s + ':</legend>';
        html += '<select id="hour_timer_' + s + 'Whale" data-mini="true">';

        for (var h = 0; h != 24; h++)
            if (h < 10) {
                html += '<option value="' + h + '">' + '0' + h + ' h</option>';
            }
            else {
                html += '<option value="' + h + '">' + h + ' h</option>';
            }

        html += '</select>';
        html += '<select id="min_timer_' + s + 'Whale" data-mini="true">';

        for (var m = 0; m != 60; m += 15)
            if (m < 10) {
                html += '<option value="' + m + '">' + '0' + m + ' m</option>';
            }
            else {
                html += '<option value="' + m + '">' + m + ' m</option>';
            }

        html += '</select>';
        html += '<select id="temp_range_' + s + 'Whale" data-mini="true" class="wider">';

        for (var t = 4; t != 31; t++)

            if (t == 4) {
                html += '<option value="' + t + '">Off</option>';
            }
        else {
            html += '<option value="' + t + '">' + t + ' &deg; C</option>';
            }

        html += '</select>';
        html += '<select id="water_timer_' + s + 'Whale" data-mini="true" class="wider">';

        for (var w = 0; w != 2; w++)

            if (w == 0) {
                html += '<option value="' + w + '">Off</option>';
            }
            else
            if (w == 1) {
                html += '<option value="' + w + '">On</option>';
            }

        html += '</select>';
        html += '</fieldset>';
    }

    // create and populate lists

    create_timersWhale();

    //Load lists with pre-set times (pretend load)
    load_timer_dataWhale();

    // Check Heater Settings Basic/Advanced and display only required timers
    show_hide_timersWhale();

    load_internal_external_temp("Whale","internal_temp", "internal_humidity", "external_temp");

    updateheatingswitchesWhale();
    heatingButtonsDisableEnableWhale();
    });


// Time checking to ensure no switch is later than next one.

function heatingButtonsDisableEnableWhale() {
    if (power == 1) {   // If Control panel is switched on carry on as normal.
        if (transmitStatus == 0) {
            if (heaterBoost == 1) {
                $("#heatingmanualswitchWhale").addClass('ui-disabled');
                $("#heatingtimerswitchWhale").addClass('ui-disabled');
                $("#heatingremoteswitchWhale").addClass('ui-disabled');
                $("#heatingboostswitchWhale").removeClass('ui-disabled');
                $("#heatinggasswitchWhale").addClass('ui-disabled');
                $("#heatingelectricswitchWhale").addClass('ui-disabled');
            } else {
                $("#heatingmanualswitchWhale").removeClass('ui-disabled');
                $("#heatingtimerswitchWhale").removeClass('ui-disabled');
                $("#heatingremoteswitchWhale").removeClass('ui-disabled');
                $("#heatingboostswitchWhale").removeClass('ui-disabled');
                $("#heatinggasswitchWhale").removeClass('ui-disabled');
                $("#heatingelectricswitchWhale").removeClass('ui-disabled');
            };
        } else if (transmitStatus > 0) {
            $("#heatingmanualswitchWhale").addClass('ui-disabled');
            $("#heatingtimerswitchWhale").addClass('ui-disabled');
            $("#heatingremoteswitchWhale").addClass('ui-disabled');
            $("#heatingboostswitchWhale").addClass('ui-disabled');
            $("#heatinggasswitchWhale").addClass('ui-disabled');
            $("#heatingelectricswitchWhale").addClass('ui-disabled');
        };
    }
    else if (power == 0) {  // If control panel is switched off then decide which functions are allowed to work.
        $("#heatingmanualswitchWhale").addClass('ui-disabled');
        $("#heatingtimerswitchWhale").addClass('ui-disabled');
        $("#heatingremoteswitchWhale").addClass('ui-disabled');
        $("#heatingboostswitchWhale").addClass('ui-disabled');
        $("#heatinggasswitchWhale").addClass('ui-disabled');
        $("#heatingelectricswitchWhale").addClass('ui-disabled');
    };
};

function heatingBoostStartWhale() {
    BoostHeat = $("#temp_range_boostWhale").val();
    BoostWater = $("#water_timer_boostWhale").val();
    BoostTime = $("#hour_timer_boostWhale").val();
    if ((BoostHeat != 4) || (BoostWater != 0)) {
        // Stops heating boost from switching on if the user does not set a temp or water temp.
        heaterBoost = 1;
        Gas = BoostGas;
        Electric = BoostElectric;
        transmitStatus = transmitID11SwitchPress;
        updateheatingswitchesWhale();
        show_hide_timersWhale();
        $("#HeatingBoostPopupDialogWhale").popup("close");
        heatingButtonsDisableEnableWhale();
        closeTimers();
        heatingMode = 1; // Switch Heater into Timed heating Mode.
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(2) }, sleeptime); 
    } else { $("#HeatingBoostPopupDialogWhale").popup("close"); };
};

function heatingBoostFinishWhale() {
    heaterBoost = 0;
    transmitStatus = transmitID11SwitchPress;
    updateheatingswitchesWhale();
    show_hide_timersWhale();
    heatingButtonsDisableEnableWhale();
    closeTimers();
    commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressHeatingBoostOnOff, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
};

function updateheatingswitchesWhale() {
    if (AhMainsPresent == 0) {
        $(".whale_mains_present_air").attr('src', "images/heating/Whale/StatusGraphics/Whale_Mains_Present_Off.png");
    } else {
        $(".whale_mains_present_air").attr('src', "images/heating/Whale/StatusGraphics/Whale_Mains_Present_On.png");
    }
    if (AhFlamePresent == 0) {
        $(".whale_flame_present_air").attr('src', "images/heating/Whale/StatusGraphics/Whale_Flame_Present_Off.png");
    } else {
        $(".whale_flame_present_air").attr('src', "images/heating/Whale/StatusGraphics/Whale_Flame_Present_On.png");
    }
    if (HeatingNow < 5) {
        $(".whale_air_heating_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_stopped.png");
    } else {
        $(".whale_air_heating_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_running.png");
    }
    if ((HeatingError == 0) || ((HeatingError <0) & (HeatingError >15))){
        $(".whale_air_error_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_Status_OK.png");
    } else {
        $(".whale_air_error_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_Status_" + HeatingError + ".png");
    }

    if (WhMainsPresent == 0) {
        $(".whale_mains_present_water").attr('src', "images/heating/Whale/StatusGraphics/Whale_Mains_Present_Off.png");
    } else {
        $(".whale_mains_present_water").attr('src', "images/heating/Whale/StatusGraphics/Whale_Mains_Present_On.png");
    }
    if (WhFlamePresent == 0) {
        $(".whale_flame_present_water").attr('src', "images/heating/Whale/StatusGraphics/Whale_Flame_Present_Off.png");
    } else {
        $(".whale_flame_present_water").attr('src', "images/heating/Whale/StatusGraphics/Whale_Flame_Present_On.png");
    }
    if (HotWaterNow < 1) {
        $(".whale_water_heating_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_stopped.png");
    } else {
        $(".whale_water_heating_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_running.png");
    }
    if ((HotWaterError == 0) || ((HotWaterError <0) & (HotWaterError >2))){
        $(".whale_water_error_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_Status_OK.png");
    } else {
        $(".whale_water_error_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_Status_" + HotWaterError + ".png");
    }

    $(".heatingmanualswitchWhale").attr('src', "images/heating/heater_timer_off_manual.png");
    $(".heatingtimerswitchWhale").attr('src', "images/heating/heater_timer_off_1day.png");
    $(".heatingremoteswitchWhale").attr('src', "images/heating/heater_timer_off_7day.png");

    if (heaterBoost == 0) {
        $(".heatingboostswitchWhale").attr('src', "images/heating/heater_timer_off_boost.png");
    } else {
        $(".heatingboostswitchWhale").attr('src', "images/heating/heater_timer_on_boost.png");
    };
    
    if (heatingMode == 0) {
        $(".heatingmanualswitchWhale").attr('src', "images/heating/heater_timer_on_manual.png");
    } else
        if (heatingMode == 1) {
            $(".heatingtimerswitchWhale").attr('src', "images/heating/heater_timer_on_1day.png");
        } else
            if (heatingMode == 2) {
                $(".heatingremoteswitchWhale").attr('src', "images/heating/heater_timer_on_7day.png");
            };

    if (Gas == 0) {
        $(".heatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_off.png");
    } else if (Gas == 1) {
        $(".heatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_fan.png");
    } else if (Gas == 2) {
        $(".heatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_gas.png");
    } else if (Gas == 3) {
        $(".heatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric1.png");
    } else if (Gas == 4) {
        $(".heatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric2.png");
    } else if (Gas == 5) {
        $(".heatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric3.png");
    };

    if (Electric == 0) {
        $(".heatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_off.png");
    } else if (Electric == 1) {
        $(".heatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_gas.png");
    } else if (Electric == 2) {
        $(".heatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric1.png");
    } else if (Electric == 3) {
        $(".heatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric2.png");
    } else if (Electric == 4) {
        $(".heatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix1.png");
    } else if (Electric == 5) {
        $(".heatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix2.png");
    };
};

function StatusPopUpWhale() {
    Heating_Error_Status.innerHTML = "";
    Water_Error_Status.innerHTML = "";
        if (HotWaterError === 0) {
            Water_Error_Status.innerHTML = "<b>System is Fine.</b>";
        } else if (HotWaterError === 1) {
            Water_Error_Status.innerHTML = "<b>Ignition fault (1)</b>" + "<br/>Check gas supply making sure there is gas in the bottle and no blockage in the gas line." + ResetClear;
        } else if (HotWaterError === 2) {
            Water_Error_Status.innerHTML = "<b>Gas overheat fault (2)</b>" + "<br/>Check water supply. Allow the heater 5 to 10 mins to cool before clearing the lockout." + ResetClear;
        } else if (HotWaterError === 3) {
            Water_Error_Status.innerHTML = "<b>Electric overheat fault (3)</b>" + "<br/>Check water supply. Allow the heater 5 to 10 mins to cool before clearing the lockout." + ResetClear;
        } else if (HotWaterError === 4) {
            Water_Error_Status.innerHTML = "<b>Supply voltage fault (4)</b>" + "<br/>Check the power supply. The voltage at the heater should be between 10V-15V." + DCClear;
        } else if (HotWaterError === 6) {
            Water_Error_Status.innerHTML = "<b>Internal fault (6)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
        } else if (HotWaterError === 7) {
            Water_Error_Status.innerHTML = "<b>Internal fault (7)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
        } else if (HotWaterError === 8) {
            Water_Error_Status.innerHTML = "<b>Internal fault (8)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
        } else if (HotWaterError === 9) {
            Water_Error_Status.innerHTML = "<b>Internal fault (9)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
        } else if (HotWaterError === 10) {
            Water_Error_Status.innerHTML = "<b>Internal fault (10)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
        } else if (HotWaterError === 15) {
            Water_Error_Status.innerHTML = "<b>General fault (15)</b>" + "<br/>Two faults have occurred at the same time OR five or more lockout clearing attempts have been unsuccessful." + ResetOnlyClear;
        } else {
            Water_Error_Status.innerHTML = "<b>Unknown Error Reported from System Code:- " + HotWaterError + " </b>";
        }

        if (HeatingError === 0) {
            Heating_Error_Status.innerHTML = "<b>System is Fine.</b>";
        } else if (HeatingError === 1) {
            Heating_Error_Status.innerHTML = "<b>Ignition fault (1)</b>" + "<br/>Check gas supply making sure there is gas in the bottle and no blockage in the gas line." + DCClear;
        } else if (HeatingError === 2) {
            Heating_Error_Status.innerHTML = "<b>Gas overheat fault (2)</b>" + "<br/>Check the air ducts and vents are not blocked or restricted. Wait at least 5 to 10 minutes to allow the Air Heater to cool before clearing the lockout." + ResetClear;
        } else if (HeatingError === 3) {
            Heating_Error_Status.innerHTML = "<b>Electric overheat fault (3)</b>" + "<br/>Check the air ducts and vents are not blocked or restricted. Wait at least 5 to 10 minutes to allow the Air Heater to cool before clearing the lockout." + ResetClear;
        } else if (HeatingError === 4) {
            Heating_Error_Status.innerHTML = "<b>Supply voltage fault (4)</b>" + "<br/>Check the power supply. The voltage at the heater should be between 10V-15V for the low electric setting and between 11.5V-15V for the other settings." + DCClear;
        } else if (HeatingError === 5) {
            Heating_Error_Status.innerHTML = "<b>Air pressure fault (5)</b>" + "<br/>Check combustion air inlet flue and exhaust flue for blockages." + DCClear;
        } else if (HeatingError === 6) {
            Heating_Error_Status.innerHTML = "<b>Internal fault (6)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
        } else if (HeatingError === 7) {
            Heating_Error_Status.innerHTML = "<b>Internal fault (7)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
        } else if (HeatingError === 8) {
            Heating_Error_Status.innerHTML = "<b>Internal fault (8)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
        } else if (HeatingError === 9) {
            Heating_Error_Status.innerHTML = "<b>Internal fault (9)</b>" + "Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
        } else if (HeatingError === 10) {
            Heating_Error_Status.innerHTML = "<b>Internal fault (10)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
        } else if (HeatingError === 11) {
            Heating_Error_Status.innerHTML = "<b>Internal fault (11)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
        } else if (HeatingError === 15) {
            Heating_Error_Status.innerHTML = "<b>General fault (15)</b>" + "<br/>Two faults have occurred at the same time OR five or more lockout clearing attempts have been unsuccessful." + ResetOnlyClear;
        } else {
            Heating_Error_Status.innerHTML = "<b>Unknown Error Reported from System Code:- " + HeatingError + " </b>";
        }
        $("#RAStatusPopupDialogWhale").popup("open");
};

function heatingBoostWhale() {
    if (transmitStatus > 0 ) {
        // do nothing ??
    } else {
        if (heaterBoost == 0) {
            $("#water_timer_boostWhale").removeClass('ui-disabled');
            $("#temp_range_boostWhale").removeClass('ui-disabled');
            BoostGas = Gas;
            if (BoostGas == 0) {
                $("#temp_range_boostWhale").val(4);
                $("#temp_range_boostWhale").selectmenu("refresh", true);
                $("#temp_range_boostWhale").addClass('ui-disabled');
                $(".boost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_off.png");
            } else if (BoostGas == 1) {
                $(".boost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_fan.png");
            } else if (BoostGas == 2) {
                $(".boost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_gas.png");
            } else if (BoostGas == 3) {
                $(".boost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric1.png");
            } else if (BoostGas == 4) {
                $(".boost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric2.png");
            } else if (BoostGas == 5) {
                $(".boost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric3.png");
            };
            BoostElectric = Electric;
            if (BoostElectric == 0) {
                $("#water_timer_boostWhale").val(0);
                $("#water_timer_boostWhale").selectmenu("refresh", true);
                $("#water_timer_boostWhale").addClass('ui-disabled');
                $(".boost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_off.png");
            } else if (BoostElectric == 1) {
                $(".boost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_gas.png");
            } else if (BoostElectric == 2) {
                $(".boost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric1.png");
            } else if (BoostElectric == 3) {
                $(".boost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric2.png");
            } else if (BoostElectric == 4) {
                $(".boost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix1.png");
            } else if (BoostElectric == 5) {
                $(".boost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix2.png");
            };
            $("#HeatingBoostPopupDialogWhale").popup("open");
        } else {
            heatingBoostFinishWhale();
        };
    };
};

function boostGasWhale() {
    $("#temp_range_boostWhale").removeClass('ui-disabled');
    BoostGas++;
    if (BoostGas > 5) { BoostGas = 0 };
    if (BoostGas == 0) {
        $("#temp_range_boostWhale").val(4);
        $("#temp_range_boostWhale").selectmenu("refresh", true);
        $("#temp_range_boostWhale").addClass('ui-disabled');
        $(".boost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_off.png");
    } else if (BoostGas == 1) {
        $(".boost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_fan.png");
    } else if (BoostGas == 2) {
        $(".boost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_gas.png");
    } else if (BoostGas == 3) {
        $(".boost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric1.png");
    } else if (BoostGas == 4) {
        $(".boost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric2.png");
    } else if (BoostGas == 5) {
        $(".boost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric3.png");
    };
}

function boostElectricWhale() {
    $("#water_timer_boostWhale").removeClass('ui-disabled');
    BoostElectric++;
    if (BoostElectric > 5) { BoostElectric = 0 };
    if (BoostElectric == 0) {
        $("#water_timer_boostWhale").val(0);
        $("#water_timer_boostWhale").selectmenu("refresh", true);
        $("#water_timer_boostWhale").addClass('ui-disabled');
        $(".boost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_off.png");
    } else if (BoostElectric == 1) {
        $(".boost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_gas.png");
    } else if (BoostElectric == 2) {
        $(".boost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric1.png");
    } else if (BoostElectric == 3) {
        $(".boost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric2.png");
    } else if (BoostElectric == 4) {
        $(".boost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix1.png");
    } else if (BoostElectric == 5) {
        $(".boost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix2.png");
    };
}

function heatingManualWhale() {
    if (transmitStatus > 0) {
    // do nothing ?? as no values have been changed
    } else {
        transmitStatus = transmitWriteToCanIDpdate;
        heatingMode = 0;
        updateheatingswitchesWhale();
        show_hide_timersWhale();
        closeTimers();
        heatingButtonsDisableEnableWhale();
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function heatingTimerWhale() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        transmitStatus = transmitWriteToCanIDpdate;
        heatingMode = 1;
        updateheatingswitchesWhale();
        show_hide_timersWhale();
        closeTimers();
        heatingButtonsDisableEnableWhale();
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function heatingRemoteWhale() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        transmitStatus = transmitWriteToCanIDpdate;
        heatingMode = 2;
        updateheatingswitchesWhale();
        show_hide_timersWhale();
        closeTimers();
        heatingButtonsDisableEnableWhale();
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function heatingGasWhale() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        if (Gas == 0) {
            Gas = 1;
        } else if (Gas == 1) {
            Gas = 2;
        } else if (Gas == 2) {
            Gas = 3;
        } else if (Gas == 3) {
            Gas = 4;
        } else if (Gas == 4) {
            Gas = 5;
        } else if (Gas == 5) {
            Gas = 0;
        };
        transmitStatus = transmitWriteToCanIDpdate;
        updateheatingswitchesWhale();
        show_hide_timersWhale();
        closeTimers();
        heatingButtonsDisableEnableWhale();
        commandRequestTimer = window.setTimeout(function () { write_options3_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function heatingElectricWhale() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        if (Electric == 0) {
            Electric = 1;
        } else if (Electric == 1) {
            Electric = 2;
        } else if (Electric == 2) {
            Electric = 3;
        } else if (Electric == 3) {
            Electric = 4;
        } else if (Electric == 4) {
            Electric = 5;
        } else if (Electric == 5) {
            Electric = 0;
        };
        transmitStatus = transmitWriteToCanIDpdate;
        updateheatingswitchesWhale();
        show_hide_timersWhale();
        closeTimers();
        heatingButtonsDisableEnableWhale();
        commandRequestTimer = window.setTimeout(function () { write_options3_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

$("#load_alldaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankWhale(0);
    };
});

$("#save_alldaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankWhale(0, "all");
        save_timer_dataWhale();
    };
});

$("#load_mondaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankWhale(1);
    };
});

$("#save_mondaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankWhale(1, "mon");
        save_timer_dataWhale();
    };
});

$("#load_tuedaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankWhale(2);
    };
});

$("#save_tuedaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankWhale(2, "tue");
        save_timer_dataWhale();
    };
});

$("#load_weddaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankWhale(3);
    };
});

$("#save_weddaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankWhale(3, "wed");
        save_timer_dataWhale();
    };
});

$("#load_thudaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankWhale(4);
    };
});

$("#save_thudaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankWhale(4, "thu");
        save_timer_dataWhale();
    };
});

$("#load_fridaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankWhale(5);
    };
});

$("#save_fridaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankWhale(5, "fri");
        save_timer_dataWhale();
    };
});

$("#load_satdaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankWhale(6);
    };
});

$("#save_satdaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankWhale(6, "sat");
        save_timer_dataWhale();
    };
});

$("#load_sundaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankWhale(7);
    };
});

$("#save_sundaysWhale").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Whale").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankWhale(7, "sun");
        save_timer_dataWhale();
    };
});

function load_heating_bankWhale(DAYnum) {
    GlobalDaynum = DAYnum;
    commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendHeaterTimes, 3) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    //write_to_CAN_CP_switches(ID11pressSendHeaterTimes, 3);
};

function write_heating_bankWhale(DAYnum, DAYtext) {
    create_times_buffer_for_writingWhale(DAYnum, DAYtext);
    create_temperature_buffer_for_writingWhale(DAYnum, DAYtext);
    create_water_buffer_for_writingWhale(DAYnum, DAYtext);
    // write first message and create loop
    commandRequestTimer = window.setTimeout(function () { write_to_CAN_heating(3) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    //write_to_CAN_heating(3); // Number 3 indicates how many messages are stored to send.
};

function create_times_buffer_for_writingWhale(DAYnum, DAYtext) {
    temporarySendBuffer1[2] = change_current_heating_on_times;
    temporarySendBuffer1[3] = change_current_heating_on_times >> 8;
    temporarySendBuffer1[4] = DAYnum;
    for (var t = 1; t != switch_number + 1; t++) {
        var buff_position = t + 4;
        var hour_value = $('#' + DAYtext + '_timerWhale #hour_timer_' + t + 'Whale').val();
        hour_value = hour_value * 4;
        var min_value = $('#' + DAYtext + '_timerWhale #min_timer_' + t + 'Whale').val();
        min_value = min_value / 15;
        time_value = hour_value + min_value;
        temporarySendBuffer1[buff_position] = time_value;
    }
};

function create_temperature_buffer_for_writingWhale(DAYnum, DAYtext) {
    temporarySendBuffer2[2] = change_current_heating_target_room_temp;
    temporarySendBuffer2[3] = change_current_heating_target_room_temp >> 8;
    temporarySendBuffer2[4] = DAYnum;
    for (var t = 1; t != switch_number + 1; t++) {
        var buff_position = t + 4;
        var temperature_value = $('#' + DAYtext + '_timerWhale #temp_range_' + t + 'Whale').val();
        temporarySendBuffer2[buff_position] = temperature_value;
    }
};

function create_water_buffer_for_writingWhale(DAYnum, DAYtext) {
    temporarySendBuffer3[2] = change_current_heating_target_water_temp;
    temporarySendBuffer3[3] = change_current_heating_target_water_temp >> 8;
    temporarySendBuffer3[4] = DAYnum;
    for (var t = 1; t != switch_number + 1; t++) {
        var buff_position = t + 4;
        var water_value = $('#' + DAYtext + '_timerWhale #water_timer_' + t + 'Whale').val();
        temporarySendBuffer3[buff_position] = water_value;
    }
};

$("#all_timerWhale").on("change", function () {
    check_hoursWhale("all");
    check_minutesWhale("all");
});

$("#mon_timerWhale").on("change", function () {
    check_hoursWhale("mon");
    check_minutesWhale("mon");
});

$("#tue_timerWhale").on("change", function () {
    check_hoursWhale("tue");
    check_minutesWhale("tue");
});

$("#wed_timerWhale").on("change", function () {
    check_hoursWhale("wed");
    check_minutesWhale("wed");
});

$("#thu_timerWhale").on("change", function () {
    check_hoursWhale("thu");
    check_minutesWhale("thu");
});

$("#fri_timerWhale").on("change", function () {
    check_hoursWhale("fri");
    check_minutesWhale("fri");
});

$("#sat_timerWhale").on("change", function () {
    check_hoursWhale("sat");
    check_minutesWhale("sat");
});

$("#sun_timerWhale").on("change", function () {
    check_hoursWhale("sun");
    check_minutesWhale("sun");
});

$("#copy_mon_to_tueWhale").on("click", function () {
    copy_day_to_next_dayWhale("mon", "tue");
});

$("#copy_tue_to_wedWhale").on("click", function () {
    copy_day_to_next_dayWhale("tue", "wed");
});

$("#copy_wed_to_thuWhale").on("click", function () {
    copy_day_to_next_dayWhale("wed", "thu");
});

$("#copy_thu_to_friWhale").on("click", function () {
    copy_day_to_next_dayWhale("thu", "fri");
});

$("#copy_fri_to_satWhale").on("click", function () {
    copy_day_to_next_dayWhale("fri", "sat");
});

$("#copy_sat_to_sunWhale").on("click", function () {
    copy_day_to_next_dayWhale("sat", "sun");
});

$("#copy_sun_to_monWhale").on("click", function () {
    copy_day_to_next_dayWhale("sun", "mon");
});

$("#mon_fill_weekWhale").on("click", function () {
    fill_weekWhale("mon");
});

$("#tue_fill_weekWhale").on("click", function () {
    fill_weekWhale("tue");
});

$("#wed_fill_weekWhale").on("click", function () {
    fill_weekWhale("wed");
});

$("#thu_fill_weekWhale").on("click", function () {
    fill_weekWhale("thu");
});

$("#fri_fill_weekWhale").on("click", function () {
    fill_weekWhale("fri");
});

$("#sat_fill_weekWhale").on("click", function () {
    fill_weekWhale("sat");
});

$("#sun_fill_weekWhale").on("click", function () {
    fill_weekWhale("sun");
});

function copy_day_to_next_dayWhale(day1, day2) {
    for (var t = 1; t != switch_number + 1; t++) {
        var hour_swap_value = $('#' + day1 + '_timerWhale #hour_timer_' + t + 'Whale').val();
        var target = $('#' + day2 + '_timerWhale #hour_timer_' + t + 'Whale');
        $(target).val(hour_swap_value);
        var min_swap_value = $('#' + day1 + '_timerWhale #min_timer_' + t + 'Whale').val();
        var target = $('#' + day2 + '_timerWhale #min_timer_' + t+ 'Whale');
        $(target).val(min_swap_value);
        var temp_swap_value = $('#' + day1 + '_timerWhale #temp_range_' + t+ 'Whale').val();
        var target = $('#' + day2 + '_timerWhale #temp_range_' + t+ 'Whale');
        $(target).val(temp_swap_value);
        var temp_swap_value = $('#' + day1 + '_timerWhale #water_timer_' + t + 'Whale').val();
        var target = $('#' + day2 + '_timerWhale #water_timer_' + t + 'Whale');
        $(target).val(temp_swap_value);
    }
    refresh_heat_timersWhale();
};

function fill_weekWhale(day) {
    var days_of_week = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    for (var i = 0; i < days_of_week.length; i++) {
        for (var t = 1; t != switch_number + 1; t++) {
            var hour_swap_value = $('#' + day + '_timerWhale #hour_timer_' + t + 'Whale').val();
            var target = $('#' + days_of_week[i] + '_timerWhale #hour_timer_' + t + 'Whale');
            $(target).val(hour_swap_value);
            var min_swap_value = $('#' + day + '_timerWhale #min_timer_' + t + 'Whale').val();
            var target = $('#' + days_of_week[i] + '_timerWhale #min_timer_' + t+ 'Whale');
            $(target).val(min_swap_value);
            var temp_swap_value = $('#' + day + '_timerWhale #temp_range_' + t+ 'Whale').val();
            var target = $('#' + days_of_week[i] + '_timerWhale #temp_range_' + t + 'Whale');
            $(target).val(temp_swap_value);
            var temp_swap_value = $('#' + day + '_timerWhale #water_timer_' + t + 'Whale').val();
            var target = $('#' + days_of_week[i] + '_timerWhale #water_timer_' + t + 'Whale');
            $(target).val(temp_swap_value);
        }
    }
    refresh_heat_timersWhale();
};

// Refresh all lists to show loaded data
function refresh_heat_timersWhale() {
    var days = ['all','mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    for (var i = 0; i < days.length; i++) {
        for (var t = 1; t != switch_number + 1; t++) {
            var hour = $('#' + days[i] + '_timerWhale #hour_timer_' + t + 'Whale');
            var min = $('#' + days[i] + '_timerWhale #min_timer_' + t + 'Whale');
            var temp = $('#' + days[i] + '_timerWhale #temp_range_' + t+ 'Whale');
            var water = $('#' + days[i] + '_timerWhale #water_timer_' + t + 'Whale');
            $(hour).selectmenu("refresh", true);
            $(min).selectmenu("refresh", true);
            $(temp).selectmenu("refresh", true);
            $(water).selectmenu("refresh", true);
        }
    }
};

function check_hoursWhale(day) {
    var time1 = +$('#' + day + '_timerWhale #hour_timer_1Whale').val();  // Var loads data as String so could not do Conditions, putting + before $ converts string to integer allowing conditional if statements.
    var time2 = +$('#' + day + '_timerWhale #hour_timer_2Whale').val();
    var time3 = +$('#' + day + '_timerWhale #hour_timer_3Whale').val();
    var time4 = +$('#' + day + '_timerWhale #hour_timer_4Whale').val();

    if (time1 > time2) {
        time2 = time1;
        swap_hour = $('#' + day + '_timerWhale #hour_timer_2Whale');
        $(swap_hour).val(time2);
    };
    if (time2 > time3) {
        time3 = time2;
        swap_hour = $('#' + day + '_timerWhale #hour_timer_3Whale');
        $(swap_hour).val(time3);
    };
    if (time3 > time4) {
        time4 = time3;
        swap_hour = $('#' + day + '_timerWhale #hour_timer_4Whale');
        $(swap_hour).val(time4);
    };
    refresh_heat_timersWhale();

};

function check_minutesWhale(day) {
    var time1 = +$('#' + day + '_timerWhale #hour_timer_1Whale').val();  // Var loads data as String so could not do Conditions, putting + before $ converts string to integer allowing conditional if statements.
    var time2 = +$('#' + day + '_timerWhale #hour_timer_2Whale').val();
    var time3 = +$('#' + day + '_timerWhale #hour_timer_3Whale').val();
    var time4 = +$('#' + day + '_timerWhale #hour_timer_4Whale').val();

    var min1 = +$('#' + day + '_timerWhale #min_timer_1Whale').val();
    var min2 = +$('#' + day + '_timerWhale #min_timer_2Whale').val();
    var min3 = +$('#' + day + '_timerWhale #min_timer_3Whale').val();
    var min4 = +$('#' + day + '_timerWhale #min_timer_4Whale').val();

    if (time1 == time2 && min1 > min2) {
        min2 = min1;
        swap_min = $('#' + day + '_timerWhale #min_timer_2Whale');
        $(swap_min).val(min2);
    };

    if (time2 == time3 && min2 > min3) {
        min3 = min2;
        swap_min = $('#' + day + '_timerWhale #min_timer_3Whale');
        $(swap_min).val(min3);
    };

    if (time3 == time4 && min3 > min4) {
        min4 = min3;
        swap_min = $('#' + day + '_timerWhale #min_timer_4Whale');
        $(swap_min).val(min4);
    };

    refresh_heat_timersWhale();
        };

function save_timer_dataWhale() {
    var days_of_week = ['all', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    for (var i = 0; i < days_of_week.length; i++) {
        for (var t = 1; t != switch_number + 1; t++) {

            var temphours = days_of_week[i] + "h" + t;
            var tempmins = days_of_week[i] + "m" + t;
            var tempdeg = days_of_week[i] + "t" + t;
            var waterdeg = days_of_week[i] + "w" + t;

            var hour_load = '#' + days_of_week[i] + '_timerWhale #hour_timer_' + t + 'Whale';
            var min_load = '#' + days_of_week[i] + '_timerWhale #min_timer_' + t + 'Whale';
            var temp_load = '#' + days_of_week[i] + '_timerWhale #temp_range_' + t + 'Whale';
            var water_load = '#' + days_of_week[i] + '_timerWhale #water_timer_' + t + 'Whale';

            HeatingData[temphours] = $(hour_load).val();
            HeatingData[tempmins] = $(min_load).val();
            HeatingData[tempdeg] = $(temp_load).val();
            HeatingData[waterdeg] = $(water_load).val();
        };
    };
    window.localStorage.setItem('HeatingData', JSON.stringify(HeatingData));
};

function load_timer_dataWhale() {
    var days_of_week = ['all', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    for (var i = 0; i < days_of_week.length; i++) {
        for (var t = 1; t != switch_number + 1; t++) {

            var temphours = days_of_week[i] + "h" + t;
            var tempmins = days_of_week[i] + "m" + t;
            var tempdeg = days_of_week[i] + "t" + t;
            var waterdeg = days_of_week[i] + "w" + t;

                try 
                {
                var data_hour_load = HeatingData[temphours];
                var data_min_load = HeatingData[tempmins];
                var data_temp_load = HeatingData[tempdeg];
                var data_water_load = HeatingData[waterdeg];
                }
                catch(error){
                    var data_hour_load = 0;
                    var data_min_load = 0;
                    var data_temp_load = 4;
                    var data_water_load = 0;
                }

                var hour_load = '#' + days_of_week[i] + '_timerWhale #hour_timer_' + t + 'Whale';
            var min_load = '#' + days_of_week[i] + '_timerWhale #min_timer_' + t + 'Whale';
            var temp_load = '#' + days_of_week[i] + '_timerWhale #temp_range_' + t + 'Whale';
            var water_load = '#' + days_of_week[i] + '_timerWhale #water_timer_' + t + 'Whale';

            $(hour_load).val(data_hour_load);
            $(min_load).val(data_min_load);
            $(temp_load).val(data_temp_load);
            $(water_load).val(data_water_load);
        };
        refresh_heat_timersWhale();
    };
};

function create_timersWhale() {
    var days_of_week = ['all','mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
    for (var i = 0; i < days_of_week.length; i++) {
        var tempday = "#" + days_of_week[i] + "_timerWhale";
        $(tempday).html(html);
        $(tempday).trigger("create");
    };
};

function show_hide_timersWhale() {
    if (transmitStatus == 99) {
        $("#heat_all_collapsibleWhale").hide();
        $("#heat_mon_collapsibleWhale").hide();
        $("#heat_tue_collapsibleWhale").hide();
        $("#heat_wed_collapsibleWhale").hide();
        $("#heat_thu_collapsibleWhale").hide();
        $("#heat_fri_collapsibleWhale").hide();
        $("#heat_sat_collapsibleWhale").hide();
        $("#heat_sun_collapsibleWhale").hide();
    }
    else {
        if (heatingMode == "1") {
            $("#heat_all_collapsibleWhale").show();
            $("#heat_mon_collapsibleWhale").hide();
            $("#heat_tue_collapsibleWhale").hide();
            $("#heat_wed_collapsibleWhale").hide();
            $("#heat_thu_collapsibleWhale").hide();
            $("#heat_fri_collapsibleWhale").hide();
            $("#heat_sat_collapsibleWhale").hide();
            $("#heat_sun_collapsibleWhale").hide();
        }
        else
            if (heatingMode == "2") {
                $("#heat_all_collapsibleWhale").hide();
                $("#heat_mon_collapsibleWhale").show();
                $("#heat_tue_collapsibleWhale").show();
                $("#heat_wed_collapsibleWhale").show();
                $("#heat_thu_collapsibleWhale").show();
                $("#heat_fri_collapsibleWhale").show();
                $("#heat_sat_collapsibleWhale").show();
                $("#heat_sun_collapsibleWhale").show();
            }
            else
                if (heatingMode == "0") {
                    $("#heat_all_collapsibleWhale").hide();
                    $("#heat_mon_collapsibleWhale").hide();
                    $("#heat_tue_collapsibleWhale").hide();
                    $("#heat_wed_collapsibleWhale").hide();
                    $("#heat_thu_collapsibleWhale").hide();
                    $("#heat_fri_collapsibleWhale").hide();
                    $("#heat_sat_collapsibleWhale").hide();
                    $("#heat_sun_collapsibleWhale").hide();
                }
        if (transmitStatus == 1) {
            $("#heat_all_collapsibleWhale").hide();
            $("#heat_mon_collapsibleWhale").hide();
            $("#heat_tue_collapsibleWhale").hide();
            $("#heat_wed_collapsibleWhale").hide();
            $("#heat_thu_collapsibleWhale").hide();
            $("#heat_fri_collapsibleWhale").hide();
            $("#heat_sat_collapsibleWhale").hide();
            $("#heat_sun_collapsibleWhale").hide();
        }
        if (power == 0) {
            $("#heat_all_collapsibleWhale").hide();
            $("#heat_mon_collapsibleWhale").hide();
            $("#heat_tue_collapsibleWhale").hide();
            $("#heat_wed_collapsibleWhale").hide();
            $("#heat_thu_collapsibleWhale").hide();
            $("#heat_fri_collapsibleWhale").hide();
            $("#heat_sat_collapsibleWhale").hide();
            $("#heat_sun_collapsibleWhale").hide();
        }
    };
};