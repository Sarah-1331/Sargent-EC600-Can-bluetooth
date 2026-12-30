// Load options and setup heat timer switches
// Load preset selected options based on (pretend loaded data).
// All heat timer on click functions are based below.
var switch_number = 4;
var temporarySendBuffer1 = new Uint8Array(MESSAGE_LENGTH);
var temporarySendBuffer2 = new Uint8Array(MESSAGE_LENGTH);
var temporarySendBuffer3 = new Uint8Array(MESSAGE_LENGTH);
var temporarySendBuffer4 = new Uint8Array(MESSAGE_LENGTH);
var temporarySendBuffer5 = new Uint8Array(MESSAGE_LENGTH);

var html = ""; // Html required to be global variable to be accessible in create_timers function.

$(document).on("pagecreate", "#heating_Alde", function (event) {
    html = "";
    for (var s = 1; s != switch_number + 1; s++) {
        html += '<fieldset data-role="controlgroup" data-type="horizontal">';
        html += '<legend>Timer: ' + s + ':</legend>';
        html += '<select id="hour_timer_' + s + 'Alde" data-mini="true">';

        for (var h = 0; h != 24; h++)
            if (h < 10) {
                html += '<option value="' + h + '">' + '0' + h + ' h</option>';
            }
            else {
                html += '<option value="' + h + '">' + h + ' h</option>';
            }

        html += '</select>';
        html += '<select id="min_timer_' + s + 'Alde" data-mini="true">';

        for (var m = 0; m != 60; m += 15)
            if (m < 10) {
                html += '<option value="' + m + '">' + '0' + m + ' m</option>';
            }
            else {
                html += '<option value="' + m + '">' + m + ' m</option>';
            }

        html += '</select>';
        html += '<select id="temp_range_' + s + 'Alde" data-mini="true" class="wider">';

        for (var t = 4; t != 31; t++)

            if (t == 4) {
                html += '<option value="' + t + '">Off</option>';
            }
            else {
                html += '<option value="' + t + '">' + t + ' &deg; C</option>';
            }

        html += '</select>';
        html += '<select id="water_timer_' + s + 'Alde" data-mini="true" class="wider">';

        for (var w = 0; w != 3; w++)

            if (w == 0) {
                html += '<option value="' + w + '">Off</option>';
            }
            else
                if (w == 1) {
                    html += '<option value="' + w + '">Normal</option>';
                }
                else
                    if (w == 2) {
                        html += '<option value="' + w + '">Boost</option>';
                    }

        html += '</select>';
        html += '</fieldset>';
    }

    // create and populate lists

    create_timersAlde();

    //Load lists with pre-set times (pretend load)
    load_timer_dataAlde();

    // Check Heater Settings Basic/Advanced and display only required timers
    show_hide_timersAlde();

    load_internal_external_temp("Alde", "internal_temp", "internal_humidity", "external_temp");

    updateheatingswitchesAlde();
    heatingButtonsDisableEnableAlde();
});



// Time checking to ensure no switch is later than next one.

function heatingButtonsDisableEnableAlde() {
    if (power == 1) {   // If Control panel is switched on carry on as normal.
        if (transmitStatus == 0) {
            if (heaterBoost == 1) {
                $("#heatingmanualswitchAlde").addClass('ui-disabled');
                $("#heatingtimerswitchAlde").addClass('ui-disabled');
                $("#heatingremoteswitchAlde").addClass('ui-disabled');
                $("#heatingboostswitchAlde").removeClass('ui-disabled');
                $("#heatinggasswitchAlde").addClass('ui-disabled');
                $("#heatingelectricswitchAlde").addClass('ui-disabled');
            } else {
                $("#heatingmanualswitchAlde").removeClass('ui-disabled');
                $("#heatingtimerswitchAlde").removeClass('ui-disabled');
                $("#heatingremoteswitchAlde").removeClass('ui-disabled');
                $("#heatingboostswitchAlde").removeClass('ui-disabled');
                $("#heatinggasswitchAlde").removeClass('ui-disabled');
                $("#heatingelectricswitchAlde").removeClass('ui-disabled');
            };
        } else if (transmitStatus > 0) {
            $("#heatingmanualswitchAlde").addClass('ui-disabled');
            $("#heatingtimerswitchAlde").addClass('ui-disabled');
            $("#heatingremoteswitchAlde").addClass('ui-disabled');
            $("#heatingboostswitchAlde").addClass('ui-disabled');
            $("#heatinggasswitchAlde").addClass('ui-disabled');
            $("#heatingelectricswitchAlde").addClass('ui-disabled');
        };
    }
    else if (power == 0) {  // If control panel is switched off then decide which functions are allowed to work.
        $("#heatingmanualswitchAlde").addClass('ui-disabled');
        $("#heatingtimerswitchAlde").addClass('ui-disabled');
        $("#heatingremoteswitchAlde").addClass('ui-disabled');
        $("#heatingboostswitchAlde").addClass('ui-disabled');
        $("#heatinggasswitchAlde").addClass('ui-disabled');
        $("#heatingelectricswitchAlde").addClass('ui-disabled');
    };
};

function heatingBoostStartAlde() {
    BoostHeat = $("#temp_range_boostAlde").val();
    BoostWater = $("#water_timer_boostAlde").val();
    BoostTime = $("#hour_timer_boostAlde").val();
    if ((BoostHeat != 4) || (BoostWater != 0)) {
        // Stops heating boost from switching on if the user does not set a temp or water temp.
        heaterBoost = 1;
        Gas = BoostGas;
        Electric = BoostElectric;
        transmitStatus = transmitID11SwitchPress;
        updateheatingswitchesAlde();
        show_hide_timersAlde();
        $("#HeatingBoostPopupDialogAlde").popup("close");
        heatingButtonsDisableEnableAlde();
        closeTimers();
        heatingMode = 1; // Switch Heater into Timed heating Mode.
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(2) }, sleeptime);
    } else { $("#HeatingBoostPopupDialogAlde").popup("close"); };
};

function heatingBoostFinishAlde() {
    heaterBoost = 0;
    transmitStatus = transmitID11SwitchPress;
    updateheatingswitchesAlde();
    show_hide_timersAlde();
    heatingButtonsDisableEnableAlde();
    closeTimers();
    commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressHeatingBoostOnOff, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
};

function updateheatingswitchesAlde() {
    if (HeatingNow < 5) {
        $(".heating_status").attr('src', "images/heating/heating_stopped.png");
    } else {
        $(".heating_status").attr('src', "images/heating/heating_running.png");
    }
    if (HotWaterNow < 1) {
        $(".water_heating_status").attr('src', "images/heating/heating_stopped.png");
    } else {
        $(".water_heating_status").attr('src', "images/heating/heating_running.png");
    }

    $(".heatingmanualswitchAlde").attr('src', "images/heating/heater_timer_off_manual.png");
    $(".heatingtimerswitchAlde").attr('src', "images/heating/heater_timer_off_1day.png");
    $(".heatingremoteswitchAlde").attr('src', "images/heating/heater_timer_off_7day.png");

    if (heaterBoost == 0) {
        $(".heatingboostswitchAlde").attr('src', "images/heating/heater_timer_off_boost.png");
    } else {
        $(".heatingboostswitchAlde").attr('src', "images/heating/heater_timer_on_boost.png");
    };

    if (heatingMode == 0) {
        $(".heatingmanualswitchAlde").attr('src', "images/heating/heater_timer_on_manual.png");
    } else
        if (heatingMode == 1) {
            $(".heatingtimerswitchAlde").attr('src', "images/heating/heater_timer_on_1day.png");
        } else
            if (heatingMode == 2) {
                $(".heatingremoteswitchAlde").attr('src', "images/heating/heater_timer_on_7day.png");
            };
    if (Gas == 0) {
        $(".heatinggasswitchAlde").attr('src', "images/heating/heating_power_off_gas.png");
    } else {
        $(".heatinggasswitchAlde").attr('src', "images/heating/heating_power_on_gas.png");
    };
    if (Electric == 0) {
        $(".heatingelectricswitchAlde").attr('src', "images/heating/heating_power_off_3kw.png");
    } else if (Electric == 1) {
        $(".heatingelectricswitchAlde").attr('src', "images/heating/heating_power_on_1kw.png");
    } else if (Electric == 2) {
        $(".heatingelectricswitchAlde").attr('src', "images/heating/heating_power_on_2kw.png");
    } else if (Electric == 3) {
        $(".heatingelectricswitchAlde").attr('src', "images/heating/heating_power_on_3kw.png");
    };
};

function heatingBoostAlde() {
    if (transmitStatus > 0) {
        // do nothing ??
    } else {
        if (heaterBoost == 0) {
            $("#water_timer_boostAlde").removeClass('ui-disabled');
            $("#temp_range_boostAlde").removeClass('ui-disabled');
            BoostGas = Gas;
            BoostElectric = Electric;
            if ((BoostGas == 0) && (BoostElectric == 0)) {
                $("#temp_range_boostAlde").val(4);
                $("#temp_range_boostAlde").selectmenu("refresh", true);
                $("#temp_range_boostAlde").addClass('ui-disabled');
                $("#water_timer_boostAlde").val(0);
                $("#water_timer_boostAlde").selectmenu("refresh", true);
                $("#water_timer_boostAlde").addClass('ui-disabled');
            }
            if (Gas == 0) {
                $(".boost_gas_Alde").attr('src', "images/heating/heating_power_off_gas.png");
            } else {
                $(".boost_gas_Alde").attr('src', "images/heating/heating_power_on_gas.png");
            };
            if (Electric == 0) {
                $(".boost_eletric_Alde").attr('src', "images/heating/heating_power_off_3kw.png");
            } else if (Electric == 1) {
                $(".boost_eletric_Alde").attr('src', "images/heating/heating_power_on_1kw.png");
            } else if (Electric == 2) {
                $(".boost_eletric_Alde").attr('src', "images/heating/heating_power_on_2kw.png");
            } else if (Electric == 3) {
                $(".boost_eletric_Alde").attr('src', "images/heating/heating_power_on_3kw.png");
            };

            $("#HeatingBoostPopupDialogAlde").popup("open");

        } else {
            heatingBoostFinishAlde();
        };
    };
};

function boostGasAlde() {
    $("#temp_range_boostAlde").removeClass('ui-disabled');
    $("#water_timer_boostAlde").removeClass('ui-disabled');
    BoostGas++;
    if (BoostGas > 1) { BoostGas = 0 };
    if ((BoostGas == 0) && (BoostElectric == 0)) {
        $("#temp_range_boostAlde").val(4);
        $("#temp_range_boostAlde").selectmenu("refresh", true);
        $("#temp_range_boostAlde").addClass('ui-disabled');
        $("#water_timer_boostAlde").val(0);
        $("#water_timer_boostAlde").selectmenu("refresh", true);
        $("#water_timer_boostAlde").addClass('ui-disabled');
    }
    if (BoostGas == 0) {
        $(".boost_gas_Alde").attr('src', "images/heating/heating_power_off_gas.png");
    } else {
        $(".boost_gas_Alde").attr('src', "images/heating/heating_power_on_gas.png");
    };
}

function boostElectricAlde() {
    $("#temp_range_boostAlde").removeClass('ui-disabled');
    $("#water_timer_boostAlde").removeClass('ui-disabled');
    BoostElectric++;
    if (BoostElectric > 3) { BoostElectric = 0 };
    if ((BoostGas == 0) && (BoostElectric == 0)) {
        $("#temp_range_boostAlde").val(4);
        $("#temp_range_boostAlde").selectmenu("refresh", true);
        $("#temp_range_boostAlde").addClass('ui-disabled');
        $("#water_timer_boostAlde").val(0);
        $("#water_timer_boostAlde").selectmenu("refresh", true);
        $("#water_timer_boostAlde").addClass('ui-disabled');
    }
    if (BoostElectric == 0) {
        $(".boost_eletric_Alde").attr('src', "images/heating/heating_power_off_3kw.png");
    } else if (BoostElectric == 1) {
        $(".boost_eletric_Alde").attr('src', "images/heating/heating_power_on_1kw.png");
    } else if (BoostElectric == 2) {
        $(".boost_eletric_Alde").attr('src', "images/heating/heating_power_on_2kw.png");
    } else if (BoostElectric == 3) {
        $(".boost_eletric_Alde").attr('src', "images/heating/heating_power_on_3kw.png");
    };
}

function heatingManualAlde() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        transmitStatus = transmitWriteToCanIDpdate;
        heatingMode = 0;
        updateheatingswitchesAlde();
        show_hide_timersAlde();
        closeTimers();
        heatingButtonsDisableEnableAlde();
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function heatingTimerAlde() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        transmitStatus = transmitWriteToCanIDpdate;
        heatingMode = 1;
        updateheatingswitchesAlde();
        show_hide_timersAlde();
        closeTimers();
        heatingButtonsDisableEnableAlde();
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function heatingRemoteAlde() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        transmitStatus = transmitWriteToCanIDpdate;
        heatingMode = 2;
        updateheatingswitchesAlde();
        show_hide_timersAlde();
        closeTimers();
        heatingButtonsDisableEnableAlde();
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function heatingGasAlde() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        if (Gas == 0) {
            Gas = 1;
        } else {
            Gas = 0;
        };
        transmitStatus = transmitWriteToCanIDpdate;
        updateheatingswitchesAlde();
        show_hide_timersAlde();
        closeTimers();
        heatingButtonsDisableEnableAlde();
        commandRequestTimer = window.setTimeout(function () { write_options3_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function heatingElectricAlde() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        if (Electric == 0) {
            Electric = 1;
        } else if (Electric == 1) {
            Electric = 2;
        } else if (Electric == 2) {
            Electric = 3;
        } else {
            Electric = 0;
        };
        transmitStatus = transmitWriteToCanIDpdate;
        updateheatingswitchesAlde();
        show_hide_timersAlde();
        closeTimers();
        heatingButtonsDisableEnableAlde();
        commandRequestTimer = window.setTimeout(function () { write_options3_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

$("#load_alldaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankAlde(0);
    };
});

$("#save_alldaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankAlde(0, "all");
        save_timer_dataAlde();
    };
});

$("#load_mondaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankAlde(1);
    };
});

$("#save_mondaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankAlde(1, "mon");
        save_timer_dataAlde();
    };
});

$("#load_tuedaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankAlde(2);
    };
});

$("#save_tuedaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankAlde(2, "tue");
        save_timer_dataAlde();
    };
});

$("#load_weddaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankAlde(3);
    };
});

$("#save_weddaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankAlde(3, "wed");
        save_timer_dataAlde();
    };
});

$("#load_thudaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankAlde(4);
    };
});

$("#save_thudaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankAlde(4, "thu");
        save_timer_dataAlde();
    };
});

$("#load_fridaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankAlde(5);
    };
});

$("#save_fridaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankAlde(5, "fri");
        save_timer_dataAlde();
    };
});

$("#load_satdaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankAlde(6);
    };
});

$("#save_satdaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankAlde(6, "sat");
        save_timer_dataAlde();
    };
});

$("#load_sundaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankAlde(7);
    };
});

$("#save_sundaysAlde").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_Alde").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankAlde(7, "sun");
        save_timer_dataAlde();
    };
});

function load_heating_bankAlde(DAYnum) {
    GlobalDaynum = DAYnum;
    commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendHeaterTimes, 3) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    //write_to_CAN_CP_switches(ID11pressSendHeaterTimes, 3);
};

function write_heating_bankAlde(DAYnum, DAYtext) {
    create_times_buffer_for_writingAlde(DAYnum, DAYtext);
    create_temperature_buffer_for_writingAlde(DAYnum, DAYtext);
    create_water_buffer_for_writingAlde(DAYnum, DAYtext);
    // write first message and create loop
    commandRequestTimer = window.setTimeout(function () { write_to_CAN_heating(3) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    //write_to_CAN_heating(3); // Number 3 indicates how many messages are stored to send.
};

function create_times_buffer_for_writingAlde(DAYnum, DAYtext) {
    temporarySendBuffer1[2] = change_current_heating_on_times;
    temporarySendBuffer1[3] = change_current_heating_on_times >> 8;
    temporarySendBuffer1[4] = DAYnum;
    for (var t = 1; t != switch_number + 1; t++) {
        var buff_position = t + 4;
        var hour_value = $('#' + DAYtext + '_timerAlde #hour_timer_' + t +'Alde').val();
        hour_value = hour_value * 4;
        var min_value = $('#' + DAYtext + '_timerAlde #min_timer_' + t + 'Alde').val();
        min_value = min_value / 15;
        time_value = hour_value + min_value;
        temporarySendBuffer1[buff_position] = time_value;
    }
};

function create_temperature_buffer_for_writingAlde(DAYnum, DAYtext) {
    temporarySendBuffer2[2] = change_current_heating_target_room_temp;
    temporarySendBuffer2[3] = change_current_heating_target_room_temp >> 8;
    temporarySendBuffer2[4] = DAYnum;
    for (var t = 1; t != switch_number + 1; t++) {
        var buff_position = t + 4;
        var temperature_value = $('#' + DAYtext + '_timerAlde #temp_range_' + t + 'Alde').val();
        temporarySendBuffer2[buff_position] = temperature_value;
    }
};

function create_water_buffer_for_writingAlde(DAYnum, DAYtext) {
    temporarySendBuffer3[2] = change_current_heating_target_water_temp;
    temporarySendBuffer3[3] = change_current_heating_target_water_temp >> 8;
    temporarySendBuffer3[4] = DAYnum;
    for (var t = 1; t != switch_number + 1; t++) {
        var buff_position = t + 4;
        var water_value = $('#' + DAYtext + '_timerAlde #water_timer_' + t + 'Alde').val();
        temporarySendBuffer3[buff_position] = water_value;
    }
};

$("#all_timerAlde").on("change", function () {
    check_hoursAlde("all");
    check_minutesAlde("all");
});

$("#mon_timerAlde").on("change",function () {
    check_hoursAlde("mon");
    check_minutesAlde("mon");
});

$("#tue_timerAlde").on("change", function () {
    check_hoursAlde("tue");
    check_minutesAlde("tue");
});

$("#wed_timerAlde").on("change", function () {
    check_hoursAlde("wed");
    check_minutesAlde("wed");
});

$("#thu_timerAlde").on("change", function () {
    check_hoursAlde("thu");
    check_minutesAlde("thu");
});

$("#fri_timerAlde").on("change", function () {
    check_hoursAlde("fri");
    check_minutesAlde("fri");
});

$("#sat_timerAlde").on("change", function () {
    check_hoursAlde("sat");
    check_minutesAlde("sat");
});

$("#sun_timerAlde").on("change",function () {
    check_hoursAlde("sun");
    check_minutesAlde("sun");
});

$("#copy_mon_to_tueAlde").on("click", function () {
    copy_day_to_next_dayAlde("mon", "tue");
});

$("#copy_tue_to_wedAlde").on("click", function () {
    copy_day_to_next_dayAlde("tue", "wed");
});

$("#copy_wed_to_thuAlde").on("click", function () {
    copy_day_to_next_dayAlde("wed", "thu");
});

$("#copy_thu_to_friAlde").on("click", function () {
    copy_day_to_next_dayAlde("thu", "fri");
});

$("#copy_fri_to_satAlde").on("click", function () {
    copy_day_to_next_dayAlde("fri", "sat");
});

$("#copy_sat_to_sunAlde").on("click", function () {
    copy_day_to_next_dayAlde("sat", "sun");
});

$("#copy_sun_to_monAlde").on("click", function () {
    copy_day_to_next_dayAlde("sun", "mon");
});

$("#mon_fill_weekAlde").on("click", function () {
    fill_weekAlde("mon");
});

$("#tue_fill_weekAlde").on("click", function () {
    fill_weekAlde("tue");
});

$("#wed_fill_weekAlde").on("click", function () {
    fill_weekAlde("wed");
});

$("#thu_fill_weekAlde").on("click", function () {
    fill_weekAlde("thu");
});

$("#fri_fill_weekAlde").on("click", function () {
    fill_weekAlde("fri");
});

$("#sat_fill_weekAlde").on("click", function () {
    fill_weekAlde("sat");
});

$("#sun_fill_weekAlde").on("click", function () {
    fill_weekAlde("sun");
});

function copy_day_to_next_dayAlde(day1, day2) {
    for (var t = 1; t != switch_number + 1; t++) {
        var hour_swap_value = $('#' + day1 + '_timerAlde #hour_timer_' + t + 'Alde').val();
        var target = $('#' + day2 + '_timerAlde #hour_timer_' + t + 'Alde');
        $(target).val(hour_swap_value);
        var min_swap_value = $('#' + day1 + '_timerAlde #min_timer_' + t + 'Alde').val();
        var target = $('#' + day2 + '_timerAlde #min_timer_' + t + 'Alde');
        $(target).val(min_swap_value);
        var temp_swap_value = $('#' + day1 + '_timerAlde #temp_range_' + t + 'Alde').val();
        var target = $('#' + day2 + '_timerAlde #temp_range_' + t + 'Alde');
        $(target).val(temp_swap_value);
        var temp_swap_value = $('#' + day1 + '_timerAlde #water_timer_' + t + 'Alde').val();
        var target = $('#' + day2 + '_timerAlde #water_timer_' + t + 'Alde');
        $(target).val(temp_swap_value);
    }
    refresh_heat_timersAlde();
};

function fill_weekAlde(day) {
    var days_of_week = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    for (var i = 0; i < days_of_week.length; i++) {
        for (var t = 1; t != switch_number + 1; t++) {
            var hour_swap_value = $('#' + day + '_timerAlde #hour_timer_' + t + 'Alde').val();
            var target = $('#' + days_of_week[i] + '_timerAlde #hour_timer_' + t + 'Alde');
            $(target).val(hour_swap_value);
            var min_swap_value = $('#' + day + '_timerAlde #min_timer_' + t + 'Alde').val();
            var target = $('#' + days_of_week[i] + '_timerAlde #min_timer_' + t + 'Alde');
            $(target).val(min_swap_value);
            var temp_swap_value = $('#' + day + '_timerAlde #temp_range_' + t + 'Alde').val();
            var target = $('#' + days_of_week[i] + '_timerAlde #temp_range_' + t + 'Alde');
            $(target).val(temp_swap_value);
            var temp_swap_value = $('#' + day + '_timerAlde #water_timer_' + t + 'Alde').val();
            var target = $('#' + days_of_week[i] + '_timerAlde #water_timer_' + t + 'Alde');
            $(target).val(temp_swap_value);
        }
    }
    refresh_heat_timersAlde();
};

// Refresh all lists to show loaded data
function refresh_heat_timersAlde() {
    var days = ['all','mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    for (var i = 0; i < days.length; i++) {
        for (var t = 1; t != switch_number + 1; t++) {
            var hour = $('#' + days[i] + '_timerAlde #hour_timer_' + t + 'Alde');
            var min = $('#' + days[i] + '_timerAlde #min_timer_' + t+ 'Alde');
            var temp = $('#' + days[i] + '_timerAlde #temp_range_' + t+ 'Alde');
            var water = $('#' + days[i] + '_timerAlde #water_timer_' + t + 'Alde');
            $(hour).selectmenu("refresh", true);
            $(min).selectmenu("refresh", true);
            $(temp).selectmenu("refresh", true);
            $(water).selectmenu("refresh", true);
            //$("#bluetooth").removeClass('ui-disabled');   // DEBUG found this in here think it is old code really old 
            //$.mobile.loading("hide");             // DEBUG found this hidden probably old code re-insert if loading page does not clear otherwise delete.
        }
    }
};

function check_hoursAlde(day) {
    var time1 = +$('#' + day + '_timerAlde #hour_timer_1Alde').val();  // Var loads data as String so could not do Conditions, putting + before $ converts string to integer allowing conditional if statements.
    var time2 = +$('#' + day + '_timerAlde #hour_timer_2Alde').val();
    var time3 = +$('#' + day + '_timerAlde #hour_timer_3Alde').val();
    var time4 = +$('#' + day + '_timerAlde #hour_timer_4Alde').val();

    if (time1 > time2) {
        time2 = time1;
        swap_hour = $('#' + day + '_timerAlde #hour_timer_2Alde');
        $(swap_hour).val(time2);
    };
    if (time2 > time3) {
        time3 = time2;
        swap_hour = $('#' + day + '_timerAlde #hour_timer_3Alde');
        $(swap_hour).val(time3);
    };
    if (time3 > time4) {
        time4 = time3;
        swap_hour = $('#' + day + '_timerAlde #hour_timer_4Alde');
        $(swap_hour).val(time4);
    };
    refresh_heat_timersAlde();

};

function check_minutesAlde(day) {
    var time1 = +$('#' + day + '_timerAlde #hour_timer_1Alde').val();  // Var loads data as String so could not do Conditions, putting + before $ converts string to integer allowing conditional if statements.
    var time2 = +$('#' + day + '_timerAlde #hour_timer_2Alde').val();
    var time3 = +$('#' + day + '_timerAlde #hour_timer_3Alde').val();
    var time4 = +$('#' + day + '_timerAlde #hour_timer_4Alde').val();

    var min1 = +$('#' + day + '_timerAlde #min_timer_1Alde').val();
    var min2 = +$('#' + day + '_timerAlde #min_timer_2Alde').val();
    var min3 = +$('#' + day + '_timerAlde #min_timer_3Alde').val();
    var min4 = +$('#' + day + '_timerAlde #min_timer_4Alde').val();

    if (time1 == time2 && min1 > min2) {
        min2 = min1;
        swap_min = $('#' + day + '_timerAlde #min_timer_2Alde');
        $(swap_min).val(min2);
    };

    if (time2 == time3 && min2 > min3) {
        min3 = min2;
        swap_min = $('#' + day + '_timerAlde #min_timer_3Alde');
        $(swap_min).val(min3);
    };

    if (time3 == time4 && min3 > min4) {
        min4 = min3;
        swap_min = $('#' + day + '_timerAlde #min_timer_4Alde');
        $(swap_min).val(min4);
    };

    refresh_heat_timersAlde();
        };

function save_timer_dataAlde() {
    var days_of_week = ['all', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    for (var i = 0; i < days_of_week.length; i++) {
        for (var t = 1; t != switch_number + 1; t++) {

            var temphours = days_of_week[i] + "h" + t;
            var tempmins = days_of_week[i] + "m" + t;
            var tempdeg = days_of_week[i] + "t" + t;
            var waterdeg = days_of_week[i] + "w" + t;

            var hour_load = '#' + days_of_week[i] + '_timerAlde #hour_timer_' + t + 'Alde';
            var min_load = '#' + days_of_week[i] + '_timerAlde #min_timer_' + t + 'Alde';
            var temp_load = '#' + days_of_week[i] + '_timerAlde #temp_range_' + t + 'Alde';
            var water_load = '#' + days_of_week[i] + '_timerAlde #water_timer_' + t + 'Alde';

            HeatingData[temphours] = $(hour_load).val();
            HeatingData[tempmins] = $(min_load).val();
            HeatingData[tempdeg] = $(temp_load).val();
            HeatingData[waterdeg] = $(water_load).val();
        };
    };
    window.localStorage.setItem('HeatingData', JSON.stringify(HeatingData));
};

function load_timer_dataAlde() {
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

                var hour_load = '#' + days_of_week[i] + '_timerAlde #hour_timer_' + t + 'Alde';
                var min_load = '#' + days_of_week[i] + '_timerAlde #min_timer_' + t + 'Alde';
                var temp_load = '#' + days_of_week[i] + '_timerAlde #temp_range_' + t + 'Alde';
                var water_load = '#' + days_of_week[i] + '_timerAlde #water_timer_' + t + 'Alde';

            $(hour_load).val(data_hour_load);
            $(min_load).val(data_min_load);
            $(temp_load).val(data_temp_load);
            $(water_load).val(data_water_load);
        };
        refresh_heat_timersAlde();
    };
};

function create_timersAlde() {
    var days_of_week = ['all','mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    for (var i = 0; i < days_of_week.length; i++) {

        var tempday = "#" + days_of_week[i] + "_timerAlde";
        $(tempday).html(html);
        $(tempday).trigger("create");
    };
};

function show_hide_timersAlde() {
    if (transmitStatus == 99) {
        $("#heat_all_collapsibleAlde").hide();
        $("#heat_mon_collapsibleAlde").hide();
        $("#heat_tue_collapsibleAlde").hide();
        $("#heat_wed_collapsibleAlde").hide();
        $("#heat_thu_collapsibleAlde").hide();
        $("#heat_fri_collapsibleAlde").hide();
        $("#heat_sat_collapsibleAlde").hide();
        $("#heat_sun_collapsibleAlde").hide();
    }
    else {
        if (heatingMode == "1") {
            $("#heat_all_collapsibleAlde").show();
            $("#heat_mon_collapsibleAlde").hide();
            $("#heat_tue_collapsibleAlde").hide();
            $("#heat_wed_collapsibleAlde").hide();
            $("#heat_thu_collapsibleAlde").hide();
            $("#heat_fri_collapsibleAlde").hide();
            $("#heat_sat_collapsibleAlde").hide();
            $("#heat_sun_collapsibleAlde").hide();
        }
        else
            if (heatingMode == "2") {
                $("#heat_all_collapsibleAlde").hide();
                $("#heat_mon_collapsibleAlde").show();
                $("#heat_tue_collapsibleAlde").show();
                $("#heat_wed_collapsibleAlde").show();
                $("#heat_thu_collapsibleAlde").show();
                $("#heat_fri_collapsibleAlde").show();
                $("#heat_sat_collapsibleAlde").show();
                $("#heat_sun_collapsibleAlde").show();
            }
            else
                if (heatingMode == "0") {
                    $("#heat_all_collapsibleAlde").hide();
                    $("#heat_mon_collapsibleAlde").hide();
                    $("#heat_tue_collapsibleAlde").hide();
                    $("#heat_wed_collapsibleAlde").hide();
                    $("#heat_thu_collapsibleAlde").hide();
                    $("#heat_fri_collapsibleAlde").hide();
                    $("#heat_sat_collapsibleAlde").hide();
                    $("#heat_sun_collapsibleAlde").hide();
                }
        if (transmitStatus == 1) {
            $("#heat_all_collapsibleAlde").hide();
            $("#heat_mon_collapsibleAlde").hide();
            $("#heat_tue_collapsibleAlde").hide();
            $("#heat_wed_collapsibleAlde").hide();
            $("#heat_thu_collapsibleAlde").hide();
            $("#heat_fri_collapsibleAlde").hide();
            $("#heat_sat_collapsibleAlde").hide();
            $("#heat_sun_collapsibleAlde").hide();
        }
        if (power == 0) {
            $("#heat_all_collapsibleAlde").hide();
            $("#heat_mon_collapsibleAlde").hide();
            $("#heat_tue_collapsibleAlde").hide();
            $("#heat_wed_collapsibleAlde").hide();
            $("#heat_thu_collapsibleAlde").hide();
            $("#heat_fri_collapsibleAlde").hide();
            $("#heat_sat_collapsibleAlde").hide();
            $("#heat_sun_collapsibleAlde").hide();
        }
    };
};