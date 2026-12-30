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

$(document).on("pagecreate", "#heating_Truma", function (event) {
  html = "";
    for (var s = 1; s != switch_number+1; s++) {
        html += '<fieldset data-role="controlgroup" data-type="horizontal">';
        html += '<legend>Timer: ' + s + ':</legend>';
        html += '<select id="hour_timer_' + s + 'Truma" data-mini="true">';

        for (var h = 0; h != 24; h++)
            if (h < 10) {
                html += '<option value="' + h + '">' + '0' + h + ' h</option>';
            }
            else {
                html += '<option value="' + h + '">' + h + ' h</option>';
            }

        html += '</select>';
        html += '<select id="min_timer_' + s + 'Truma" data-mini="true">';

        for (var m = 0; m != 60; m += 15)
            if (m < 10) {
                html += '<option value="' + m + '">' + '0' + m + ' m</option>';
            }
            else {
                html += '<option value="' + m + '">' + m + ' m</option>';
            }

        html += '</select>';
        html += '<select id="temp_range_' + s + 'Truma" data-mini="true" class="wider">';

        for (var t = 4; t != 31; t++)

            if (t == 4) {
                html += '<option value="' + t + '">Off</option>';
            }
        else {
            html += '<option value="' + t + '">' + t + ' &deg; C</option>';
            }

        html += '</select>';
        html += '<select id="water_timer_' + s + 'Truma" data-mini="true" class="wider">';

        for (var w = 0; w != 3; w++)

            if (w == 0) {
                html += '<option value="' + w + '">Off</option>';
            }
            else
            if (w == 1) {
                html += '<option value="' + w + '">Eco</option>';
            }
            else
                if (w == 2) {
                    html += '<option value="' + w + '">Hot</option>';
                }

        html += '</select>';
        html += '</fieldset>';
    }

    // create and populate lists

    create_timersTruma();

    //Load lists with pre-set times (pretend load)
    load_timer_dataTruma();

    // Check Heater Settings Basic/Advanced and display only required timers
    show_hide_timersTruma();

    load_internal_external_temp("Truma","internal_temp", "internal_humidity", "external_temp");

    updateheatingswitchesTruma();
    heatingButtonsDisableEnableTruma();
    });


// Time checking to ensure no switch is later than next one.

function heatingButtonsDisableEnableTruma() {
    if (power == 1) {   // If Control panel is switched on carry on as normal.
        if (transmitStatus == 0) {
            if (heaterBoost == 1) {
                $("#heatingmanualswitchTruma").addClass('ui-disabled');
                $("#heatingtimerswitchTruma").addClass('ui-disabled');
                $("#heatingremoteswitchTruma").addClass('ui-disabled');
                $("#heatingboostswitchTruma").removeClass('ui-disabled');
                $("#heatingelectricswitchTruma").addClass('ui-disabled');
            } else {
                $("#heatingmanualswitchTruma").removeClass('ui-disabled');
                $("#heatingtimerswitchTruma").removeClass('ui-disabled');
                $("#heatingremoteswitchTruma").removeClass('ui-disabled');
                $("#heatingboostswitchTruma").removeClass('ui-disabled');
                $("#heatingelectricswitchTruma").removeClass('ui-disabled');
            };
        } else if (transmitStatus > 0) {
            $("#heatingmanualswitchTruma").addClass('ui-disabled');
            $("#heatingtimerswitchTruma").addClass('ui-disabled');
            $("#heatingremoteswitchTruma").addClass('ui-disabled');
            $("#heatingboostswitchTruma").addClass('ui-disabled');
            $("#heatingelectricswitchTruma").addClass('ui-disabled');
        };
    }
    else if (power == 0) {  // If control panel is switched off then decide which functions are allowed to work.
        $("#heatingmanualswitchTruma").addClass('ui-disabled');
        $("#heatingtimerswitchTruma").addClass('ui-disabled');
        $("#heatingremoteswitchTruma").addClass('ui-disabled');
        $("#heatingboostswitchTruma").addClass('ui-disabled');
        $("#heatingelectricswitchTruma").addClass('ui-disabled');
    };
};

function heatingBoostStartTruma() {
    BoostHeat = $("#temp_range_boostTruma").val();
    BoostWater = $("#water_timer_boostTruma").val();
    BoostTime = $("#hour_timer_boostTruma").val();
    if ((BoostHeat != 4) || (BoostWater != 0)) {
        // Stops heating boost from switching on if the user does not set a temp or water temp.
        heaterBoost = 1;
        Electric = BoostElectric;
        transmitStatus = transmitID11SwitchPress;
        updateheatingswitchesTruma();
        show_hide_timersTruma();
        $("#HeatingBoostPopupDialogTruma").popup("close");
        heatingButtonsDisableEnableTruma();
        closeTimers();
        heatingMode = 1; // Switch Heater into Timed heating Mode.
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(2) }, sleeptime);
    } else { $("#HeatingBoostPopupDialogTruma").popup("close"); };
};

function heatingBoostFinishTruma() {
    heaterBoost = 0;
    transmitStatus = transmitID11SwitchPress;
    updateheatingswitchesTruma();
    show_hide_timersTruma();
    heatingButtonsDisableEnableTruma();
    closeTimers();
    commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressHeatingBoostOnOff, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
};

function updateheatingswitchesTruma() {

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

    $(".heatingmanualswitchTruma").attr('src', "images/heating/heater_timer_off_manual.png");
    $(".heatingtimerswitchTruma").attr('src', "images/heating/heater_timer_off_1day.png");
    $(".heatingremoteswitchTruma").attr('src', "images/heating/heater_timer_off_7day.png");

    if (heaterBoost == 0) {
        $(".heatingboostswitchTruma").attr('src', "images/heating/heater_timer_off_boost.png");
    } else {
        $(".heatingboostswitchTruma").attr('src', "images/heating/heater_timer_on_boost.png");
    };
    
    if (heatingMode == 0) {
        $(".heatingmanualswitchTruma").attr('src', "images/heating/heater_timer_on_manual.png");
    } else
        if (heatingMode == 1) {
            $(".heatingtimerswitchTruma").attr('src', "images/heating/heater_timer_on_1day.png");
        } else
            if (heatingMode == 2) {
                $(".heatingremoteswitchTruma").attr('src', "images/heating/heater_timer_on_7day.png");
            };
     if (Electric == 0) {
        $(".heatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_gas.png");
    } else if (Electric == 1) {
        $(".heatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_mix1.png");
    } else if (Electric == 2) {
        $(".heatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_mix2.png");
    } else if (Electric == 3) {
        $(".heatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_electric1.png");
    } else if (Electric == 4) {
        $(".heatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_electric2.png");
    };
};

function heatingBoostTruma() {
    if (transmitStatus > 0 ) {
        // do nothing ??
    } else {
        if (heaterBoost == 0) {
            BoostElectric = Electric;
            if (BoostElectric == 0) {
                $(".boost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_gas.png");
            } else if (BoostElectric == 1) {
                $(".boost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_mix1.png");
            } else if (BoostElectric == 2) {
                $(".boost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_mix2.png");
            } else if (BoostElectric == 3) {
                $(".boost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_electric1.png");
            } else if (BoostElectric == 4) {
                $(".boost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_electric2.png");
            };
            $("#HeatingBoostPopupDialogTruma").popup("open");

        } else {
            heatingBoostFinishTruma();
        };
    };
};

function boostElectricTruma() {
    BoostElectric++;
    if (BoostElectric > 4) { BoostElectric = 0 };
    if (BoostElectric == 0) {
        $(".boost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_gas.png");
    } else if (BoostElectric == 1) {
        $(".boost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_mix1.png");
    } else if (BoostElectric == 2) {
        $(".boost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_mix2.png");
    } else if (BoostElectric == 3) {
        $(".boost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_electric1.png");
    } else if (BoostElectric == 4) {
        $(".boost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_electric2.png");
    };
}

function heatingManualTruma() {
    if (transmitStatus > 0) {
    // do nothing ?? as no values have been changed
    } else {
        transmitStatus = transmitWriteToCanIDpdate;
        heatingMode = 0;
        updateheatingswitchesTruma();
        show_hide_timersTruma();
        closeTimers();
        heatingButtonsDisableEnableTruma();
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function heatingTimerTruma() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        transmitStatus = transmitWriteToCanIDpdate;
        heatingMode = 1;
        updateheatingswitchesTruma();
        show_hide_timersTruma();
        closeTimers();
        heatingButtonsDisableEnableTruma();
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function heatingRemoteTruma() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        transmitStatus = transmitWriteToCanIDpdate;
        heatingMode = 2;
        updateheatingswitchesTruma();
        show_hide_timersTruma();
        closeTimers();
        heatingButtonsDisableEnableTruma();
        commandRequestTimer = window.setTimeout(function () { write_options2_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function heatingElectricTruma() {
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
        } else {
            Electric = 0;
        };
        transmitStatus = transmitWriteToCanIDpdate;
        updateheatingswitchesTruma();
        show_hide_timersTruma();
        closeTimers();
        heatingButtonsDisableEnableTruma();
        commandRequestTimer = window.setTimeout(function () { write_options3_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

$("#load_alldaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankTruma(0);
    };
});

$("#save_alldaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankTruma(0, "all");
        save_timer_dataTruma();
    };
});

$("#load_mondaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankTruma(1);
    };
});

$("#save_mondaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankTruma(1, "mon");
        save_timer_dataTruma();
    };
});

$("#load_tuedaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankTruma(2);
    };
});

$("#save_tuedaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankTruma(2, "tue");
        save_timer_dataTruma();
    };
});

$("#load_weddaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankTruma(3);
    };
});

$("#save_weddaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankTruma(3, "wed");
        save_timer_dataTruma();
    };
});

$("#load_thudaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankTruma(4);
    };
});

$("#save_thudaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankTruma(4, "thu");
        save_timer_dataTruma();
    };
});

$("#load_fridaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankTruma(5);
    };
});

$("#save_fridaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankTruma(5, "fri");
        save_timer_dataTruma();
    };
});

$("#load_satdaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankTruma(6);
    };
});

$("#save_satdaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankTruma(6, "sat");
        save_timer_dataTruma();
    };
});

$("#load_sundaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Loading Data",
            textVisible: true
        });
        transmitStatus = transmitID11SwitchPress;
        closeTimers();
        load_heating_bankTruma(7);
    };
});

$("#save_sundaysTruma").on("click", function () {
    if (transmitStatus > 0) {

    } else {
        $("#heating_truma").addClass('ui-disabled');
        $.mobile.loading("show", {
            text: "Saving Data",
            textVisible: true
        });
        transmitStatus = transmitWriteToCanHeatingUpdate;
        closeTimers();
        write_heating_bankTruma(7, "sun");
        save_timer_dataTruma();
    };
});

function load_heating_bankTruma(DAYnum) {
    GlobalDaynum = DAYnum;
    commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSendHeaterTimes, 3) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    //write_to_CAN_CP_switches(ID11pressSendHeaterTimes, 3);
};

function write_heating_bankTruma(DAYnum, DAYtext) {
    create_times_buffer_for_writingTruma(DAYnum, DAYtext);
    create_temperature_buffer_for_writingTruma(DAYnum, DAYtext);
    create_water_buffer_for_writingTruma(DAYnum, DAYtext);
    // write first message and create loop
    commandRequestTimer = window.setTimeout(function () { write_to_CAN_heating(3) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    //write_to_CAN_heating(3); // Number 3 indicates how many messages are stored to send.
};

function create_times_buffer_for_writingTruma(DAYnum, DAYtext) {
    temporarySendBuffer1[2] = change_current_heating_on_times;
    temporarySendBuffer1[3] = change_current_heating_on_times >> 8;
    temporarySendBuffer1[4] = DAYnum;
    for (var t = 1; t != switch_number + 1; t++) {
        var buff_position = t + 4;
        var hour_value = $('#' + DAYtext + '_timerTruma #hour_timer_' + t + 'Truma').val();
        hour_value = hour_value * 4;
        var min_value = $('#' + DAYtext + '_timerTruma #min_timer_' + t + 'Truma').val();
        min_value = min_value / 15;
        time_value = hour_value + min_value;
        temporarySendBuffer1[buff_position] = time_value;
    }
};

function create_temperature_buffer_for_writingTruma(DAYnum, DAYtext) {
    temporarySendBuffer2[2] = change_current_heating_target_room_temp;
    temporarySendBuffer2[3] = change_current_heating_target_room_temp >> 8;
    temporarySendBuffer2[4] = DAYnum;
    for (var t = 1; t != switch_number + 1; t++) {
        var buff_position = t + 4;
        var temperature_value = $('#' + DAYtext + '_timerTruma #temp_range_' + t + 'Truma').val();
        temporarySendBuffer2[buff_position] = temperature_value;
    }
};

function create_water_buffer_for_writingTruma(DAYnum, DAYtext) {
    temporarySendBuffer3[2] = change_current_heating_target_water_temp;
    temporarySendBuffer3[3] = change_current_heating_target_water_temp >> 8;
    temporarySendBuffer3[4] = DAYnum;
    for (var t = 1; t != switch_number + 1; t++) {
        var buff_position = t + 4;
        var water_value = $('#' + DAYtext + '_timerTruma #water_timer_' + t + 'Truma').val();
        temporarySendBuffer3[buff_position] = water_value;
    }
};

$("#all_timerTruma").on("change", function () {
    check_hoursTruma("all");
    check_minutesTruma("all");
});

$("#mon_timerTruma").on("change", function () {
    check_hoursTruma("mon");
    check_minutesTruma("mon");
});

$("#tue_timerTruma").on("change", function () {
    check_hoursTruma("tue");
    check_minutesTruma("tue");
});

$("#wed_timerTruma").on("change", function () {
    check_hoursTruma("wed");
    check_minutesTruma("wed");
});

$("#thu_timerTruma").on("change", function () {
    check_hoursTruma("thu");
    check_minutesTruma("thu");
});

$("#fri_timerTruma").on("change", function () {
    check_hoursTruma("fri");
    check_minutesTruma("fri");
});

$("#sat_timerTruma").on("change", function () {
    check_hoursTruma("sat");
    check_minutesTruma("sat");
});

$("#sun_timerTruma").on("change", function () {
    check_hoursTruma("sun");
    check_minutesTruma("sun");
});

$("#copy_mon_to_tueTruma").on("click", function () {
    copy_day_to_next_dayTruma("mon", "tue");
});

$("#copy_tue_to_wedTruma").on("click", function () {
    copy_day_to_next_dayTruma("tue", "wed");
});

$("#copy_wed_to_thuTruma").on("click", function () {
    copy_day_to_next_dayTruma("wed", "thu");
});

$("#copy_thu_to_friTruma").on("click", function () {
    copy_day_to_next_dayTruma("thu", "fri");
});

$("#copy_fri_to_satTruma").on("click", function () {
    copy_day_to_next_dayTruma("fri", "sat");
});

$("#copy_sat_to_sunTruma").on("click", function () {
    copy_day_to_next_dayTruma("sat", "sun");
});

$("#copy_sun_to_monTruma").on("click", function () {
    copy_day_to_next_dayTruma("sun", "mon");
});

$("#mon_fill_weekTruma").on("click", function () {
    fill_weekTruma("mon");
});

$("#tue_fill_weekTruma").on("click", function () {
    fill_weekTruma("tue");
});

$("#wed_fill_weekTruma").on("click", function () {
    fill_weekTruma("wed");
});

$("#thu_fill_weekTruma").on("click", function () {
    fill_weekTruma("thu");
});

$("#fri_fill_weekTruma").on("click", function () {
    fill_weekTruma("fri");
});

$("#sat_fill_weekTruma").on("click", function () {
    fill_weekTruma("sat");
});

$("#sun_fill_weekTruma").on("click", function () {
    fill_weekTruma("sun");
});

function copy_day_to_next_dayTruma(day1, day2) {
    for (var t = 1; t != switch_number + 1; t++) {
        var hour_swap_value = $('#' + day1 + '_timerTruma #hour_timer_' + t + 'Truma').val();
        var target = $('#' + day2 + '_timerTruma #hour_timer_' + t + 'Truma');
        $(target).val(hour_swap_value);
        var min_swap_value = $('#' + day1 + '_timerTruma #min_timer_' + t + 'Truma').val();
        var target = $('#' + day2 + '_timerTruma #min_timer_' + t + 'Truma');
        $(target).val(min_swap_value);
        var temp_swap_value = $('#' + day1 + '_timerTruma #temp_range_' + t + 'Truma').val();
        var target = $('#' + day2 + '_timerTruma #temp_range_' + t + 'Truma');
        $(target).val(temp_swap_value);
        var temp_swap_value = $('#' + day1 + '_timerTruma #water_timer_' + t + 'Truma').val();
        var target = $('#' + day2 + '_timerTruma #water_timer_' + t + 'Truma');
        $(target).val(temp_swap_value);
    }
    refresh_heat_timersTruma();
};

function fill_weekTruma(day) {
    var days_of_week = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    for (var i = 0; i < days_of_week.length; i++) {
        for (var t = 1; t != switch_number + 1; t++) {
            var hour_swap_value = $('#' + day + '_timerTruma #hour_timer_' + t + 'Truma').val();
            var target = $('#' + days_of_week[i] + '_timerTruma #hour_timer_' + t + 'Truma');
            $(target).val(hour_swap_value);
            var min_swap_value = $('#' + day + '_timerTruma #min_timer_' + t + 'Truma').val();
            var target = $('#' + days_of_week[i] + '_timerTruma #min_timer_' + t + 'Truma');
            $(target).val(min_swap_value);
            var temp_swap_value = $('#' + day + '_timerTruma #temp_range_' + t + 'Truma').val();
            var target = $('#' + days_of_week[i] + '_timerTruma #temp_range_' + t + 'Truma');
            $(target).val(temp_swap_value);
            var temp_swap_value = $('#' + day + '_timerTruma #water_timer_' + t + 'Truma').val();
            var target = $('#' + days_of_week[i] + '_timerTruma #water_timer_' + t + 'Truma');
            $(target).val(temp_swap_value);
        }
    }
    refresh_heat_timersTruma();
};

// Refresh all lists to show loaded data
function refresh_heat_timersTruma() {
    var days = ['all','mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    for (var i = 0; i < days.length; i++) {
        for (var t = 1; t != switch_number + 1; t++) {
            var hour = $('#' + days[i] + '_timerTruma #hour_timer_' + t + 'Truma');
            var min = $('#' + days[i] + '_timerTruma #min_timer_' + t + 'Truma');
            var temp = $('#' + days[i] + '_timerTruma #temp_range_' + t + 'Truma');
            var water = $('#' + days[i] + '_timerTruma #water_timer_' + t + 'Truma');
            $(hour).selectmenu("refresh", true);
            $(min).selectmenu("refresh", true);
            $(temp).selectmenu("refresh", true);
            $(water).selectmenu("refresh", true);
            //$("#bluetooth").removeClass('ui-disabled');   // DEBUG found this in here think it is old code really old 
            //$.mobile.loading("hide");             // DEBUG found this hidden probably old code re-insert if loading page does not clear otherwise delete.
        }
    }
};

function check_hoursTruma(day) {
    var time1 = +$('#' + day + '_timerTruma #hour_timer_1Truma').val();  // Var loads data as String so could not do Conditions, putting + before $ converts string to integer allowing conditional if statements.
    var time2 = +$('#' + day + '_timerTruma #hour_timer_2Truma').val();
    var time3 = +$('#' + day + '_timerTruma #hour_timer_3Truma').val();
    var time4 = +$('#' + day + '_timerTruma #hour_timer_4Truma').val();

    if (time1 > time2) {
        time2 = time1;
        swap_hour = $('#' + day + '_timerTruma #hour_timer_2Truma');
        $(swap_hour).val(time2);
    };
    if (time2 > time3) {
        time3 = time2;
        swap_hour = $('#' + day + '_timerTruma #hour_timer_3Truma');
        $(swap_hour).val(time3);
    };
    if (time3 > time4) {
        time4 = time3;
        swap_hour = $('#' + day + '_timerTruma #hour_timer_4Truma');
        $(swap_hour).val(time4);
    };
    refresh_heat_timersTruma();

};

function check_minutesTruma(day) {
    var time1 = +$('#' + day + '_timerTruma #hour_timer_1Truma').val();  // Var loads data as String so could not do Conditions, putting + before $ converts string to integer allowing conditional if statements.
    var time2 = +$('#' + day + '_timerTruma #hour_timer_2Truma').val();
    var time3 = +$('#' + day + '_timerTruma #hour_timer_3Truma').val();
    var time4 = +$('#' + day + '_timerTruma #hour_timer_4Truma').val();

    var min1 = +$('#' + day + '_timerTruma #min_timer_1Truma').val();
    var min2 = +$('#' + day + '_timerTruma #min_timer_2Truma').val();
    var min3 = +$('#' + day + '_timerTruma #min_timer_3Truma').val();
    var min4 = +$('#' + day + '_timerTruma #min_timer_4Truma').val();

    if (time1 == time2 && min1 > min2) {
        min2 = min1;
        swap_min = $('#' + day + '_timerTruma #min_timer_2Truma');
        $(swap_min).val(min2);
    };

    if (time2 == time3 && min2 > min3) {
        min3 = min2;
        swap_min = $('#' + day + '_timerTruma #min_timer_3Truma');
        $(swap_min).val(min3);
    };

    if (time3 == time4 && min3 > min4) {
        min4 = min3;
        swap_min = $('#' + day + '_timerTruma #min_timer_4Truma');
        $(swap_min).val(min4);
    };

    refresh_heat_timersTruma();
        };

function save_timer_dataTruma() {
    var days_of_week = ['all', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    for (var i = 0; i < days_of_week.length; i++) {
        for (var t = 1; t != switch_number + 1; t++) {

            var temphours = days_of_week[i] + "h" + t;
            var tempmins = days_of_week[i] + "m" + t;
            var tempdeg = days_of_week[i] + "t" + t;
            var waterdeg = days_of_week[i] + "w" + t;

            var hour_load = '#' + days_of_week[i] + '_timerTruma #hour_timer_' + t + 'Truma';
            var min_load = '#' + days_of_week[i] + '_timerTruma #min_timer_' + t + 'Truma';
            var temp_load = '#' + days_of_week[i] + '_timerTruma #temp_range_' + t + 'Truma';
            var water_load = '#' + days_of_week[i] + '_timerTruma #water_timer_' + t + 'Truma';

            HeatingData[temphours] = $(hour_load).val();
            HeatingData[tempmins] = $(min_load).val();
            HeatingData[tempdeg] = $(temp_load).val();
            HeatingData[waterdeg] = $(water_load).val();
        };
    };
    window.localStorage.setItem('HeatingData', JSON.stringify(HeatingData));
};

function load_timer_dataTruma() {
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

                var hour_load = '#' + days_of_week[i] + '_timerTruma #hour_timer_' + t + 'Truma';
                var min_load = '#' + days_of_week[i] + '_timerTruma #min_timer_' + t + 'Truma';
                var temp_load = '#' + days_of_week[i] + '_timerTruma #temp_range_' + t + 'Truma';
                var water_load = '#' + days_of_week[i] + '_timerTruma #water_timer_' + t + 'Truma';

            $(hour_load).val(data_hour_load);
            $(min_load).val(data_min_load);
            $(temp_load).val(data_temp_load);
            $(water_load).val(data_water_load);
        };
        refresh_heat_timersTruma();
    };
};

function create_timersTruma() {
    var days_of_week = ['all','mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    for (var i = 0; i < days_of_week.length; i++) {

        var tempday = "#" + days_of_week[i] + "_timerTruma";
        $(tempday).html(html);
        $(tempday).trigger("create");
    };
};

function show_hide_timersTruma() {
    if (transmitStatus == 99) {
        $("#heat_all_collapsibleTruma").hide();
        $("#heat_mon_collapsibleTruma").hide();
        $("#heat_tue_collapsibleTruma").hide();
        $("#heat_wed_collapsibleTruma").hide();
        $("#heat_thu_collapsibleTruma").hide();
        $("#heat_fri_collapsibleTruma").hide();
        $("#heat_sat_collapsibleTruma").hide();
        $("#heat_sun_collapsibleTruma").hide();
    }
    else {
        if (heatingMode == "1") {
            $("#heat_all_collapsibleTruma").show();
            $("#heat_mon_collapsibleTruma").hide();
            $("#heat_tue_collapsibleTruma").hide();
            $("#heat_wed_collapsibleTruma").hide();
            $("#heat_thu_collapsibleTruma").hide();
            $("#heat_fri_collapsibleTruma").hide();
            $("#heat_sat_collapsibleTruma").hide();
            $("#heat_sun_collapsibleTruma").hide();
        }
        else
            if (heatingMode == "2") {
                $("#heat_all_collapsibleTruma").hide();
                $("#heat_mon_collapsibleTruma").show();
                $("#heat_tue_collapsibleTruma").show();
                $("#heat_wed_collapsibleTruma").show();
                $("#heat_thu_collapsibleTruma").show();
                $("#heat_fri_collapsibleTruma").show();
                $("#heat_sat_collapsibleTruma").show();
                $("#heat_sun_collapsibleTruma").show();
            }
            else
                if (heatingMode == "0") {
                    $("#heat_all_collapsibleTruma").hide();
                    $("#heat_mon_collapsibleTruma").hide();
                    $("#heat_tue_collapsibleTruma").hide();
                    $("#heat_wed_collapsibleTruma").hide();
                    $("#heat_thu_collapsibleTruma").hide();
                    $("#heat_fri_collapsibleTruma").hide();
                    $("#heat_sat_collapsibleTruma").hide();
                    $("#heat_sun_collapsibleTruma").hide();
                }
        if (transmitStatus == 1) {
            $("#heat_all_collapsibleTruma").hide();
            $("#heat_mon_collapsibleTruma").hide();
            $("#heat_tue_collapsibleTruma").hide();
            $("#heat_wed_collapsibleTruma").hide();
            $("#heat_thu_collapsibleTruma").hide();
            $("#heat_fri_collapsibleTruma").hide();
            $("#heat_sat_collapsibleTruma").hide();
            $("#heat_sun_collapsibleTruma").hide();
        }
        if (power == 0) {
            $("#heat_all_collapsibleTruma").hide();
            $("#heat_mon_collapsibleTruma").hide();
            $("#heat_tue_collapsibleTruma").hide();
            $("#heat_wed_collapsibleTruma").hide();
            $("#heat_thu_collapsibleTruma").hide();
            $("#heat_fri_collapsibleTruma").hide();
            $("#heat_sat_collapsibleTruma").hide();
            $("#heat_sun_collapsibleTruma").hide();
        }
    };
};