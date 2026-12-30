heatingButtonTimer = 0; // Timer reference to allow us to clear updates to heating if we are multi pressing buttons.

$(document).ready(function () {
    RemoteAppButtonsDisableEnable();
    updateRemoteAppswitches();
});

function checkBLEStatus() {
    if (connectionStatus == "BLE") {
        navigator.notification.alert(
'Disconnecting from Bluetooth. Please note there is a five minute time out after using a Remote App control before the Bluetooth will advertise again.',  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);
        $('#disconnectButton').click();
    }
    hasEverConnected = "no";
    deviceList.innerHTML = '';
}

function RAshowdelaytimer(page, message) {
    $("#" + page).addClass('ui-disabled');
    $.mobile.loading("show", {
        text: message,  //  "Communicating with Vehicle ..."
        textVisible: true
    });
};

function RAhidedelaytimer(page) {
    $.mobile.loading("hide");
    $("#" + page).removeClass('ui-disabled');
    RAtransmitStatus = 0;
};

function RemoteAppButtonsDisableEnable() {
    if (RemoteConnect == 1) { // We have connected so configure which buttons to enable.
        if (RApower == 1) {       // RApower is on do everthing as normal
            if (RAtransmitStatus == 0) {
                if (RAheaterBoost == 1) {
                    $("#RApowerselectorswitch").removeClass('ui-disabled');
                    $("#RAheatingboostswitch").removeClass('ui-disabled');
                    $("#RAheatingmanualswitch").addClass('ui-disabled');
                    $("#RAheatingtimerswitch").addClass('ui-disabled');
                    $("#RAheatingremoteswitch").addClass('ui-disabled');
                    $("#RAheatinggasswitchAlde").addClass('ui-disabled');
                    $("#RAheatingelectricswitchAlde").addClass('ui-disabled');
                    $("#RAheatingelectricswitchTruma").addClass('ui-disabled');
                    $("#RATrumaHeatingOffPopUp").addClass('ui-disabled');
                    $("#RAheatinggasswitchWhale").addClass('ui-disabled');
                    $("#RAheatingelectricswitchWhale").addClass('ui-disabled');
                    $("#RApumpswitch").removeClass('ui-disabled');
                    $("#RAdim1Lightswitch").removeClass('ui-disabled');
                    $("#RAdim2Lightswitch").removeClass('ui-disabled');
                    $("#RAawningLightswitch").removeClass('ui-disabled');
                    $("#RAcabinLightswitch").removeClass('ui-disabled');
                    $("#RAentrylightswitch").removeClass('ui-disabled');
                    $("#RAtankfillheaterswitch").removeClass('ui-disabled');
                } else {
                    $("#RApowerselectorswitch").removeClass('ui-disabled');
                    $("#RAheatingboostswitch").removeClass('ui-disabled');
                    $("#RApumpswitch").removeClass('ui-disabled');
                    $("#RAdim1Lightswitch").removeClass('ui-disabled');
                    $("#RAdim2Lightswitch").removeClass('ui-disabled');
                    $("#RAawningLightswitch").removeClass('ui-disabled');
                    $("#RAcabinLightswitch").removeClass('ui-disabled');
                    $("#RAentrylightswitch").removeClass('ui-disabled');
                    $("#RAheatingmanualswitch").removeClass('ui-disabled');
                    $("#RAheatingtimerswitch").removeClass('ui-disabled');
                    $("#RAheatingremoteswitch").removeClass('ui-disabled');
                    $("#RAheatinggasswitchAlde").removeClass('ui-disabled');
                    $("#RAheatingelectricswitchAlde").removeClass('ui-disabled');
                    $("#RAheatingelectricswitchTruma").removeClass('ui-disabled');
                    $("#RATrumaHeatingOffPopUp").addClass('ui-disabled'); // This switch has more complex controls so is always disabled and activated within updateRemoteAppswitches()
                    $("#RAheatinggasswitchWhale").removeClass('ui-disabled');
                    $("#RAheatingelectricswitchWhale").removeClass('ui-disabled');
                    $("#RAtankfillheaterswitch").removeClass('ui-disabled');
                }
            }
            else if (RAtransmitStatus > 0) {
                $("#RApowerselectorswitch").addClass('ui-disabled');
                $("#RAheatingboostswitch").addClass('ui-disabled');
                $("#RApumpswitch").addClass('ui-disabled');
                $("#RAdim1Lightswitch").addClass('ui-disabled');
                $("#RAdim2Lightswitch").addClass('ui-disabled');
                $("#RAawningLightswitch").addClass('ui-disabled');
                $("#RAcabinLightswitch").addClass('ui-disabled');
                $("#RAentrylightswitch").addClass('ui-disabled');
                $("#RAheatingmanualswitch").addClass('ui-disabled');
                $("#RAheatingtimerswitch").addClass('ui-disabled');
                $("#RAheatingremoteswitch").addClass('ui-disabled');
                $("#RAheatinggasswitchAlde").addClass('ui-disabled');
                $("#RAheatingelectricswitchAlde").addClass('ui-disabled');
                $("#RAheatingelectricswitchTruma").addClass('ui-disabled');
                $("#RATrumaHeatingOffPopUp").addClass('ui-disabled');
                $("#RAheatinggasswitchWhale").addClass('ui-disabled');
                $("#RAheatingelectricswitchWhale").addClass('ui-disabled');
                $("#RAtankfillheaterswitch").addClass('ui-disabled');
            };
        }
        else if (RApower == 0) {
            $("#RApowerselectorswitch").removeClass('ui-disabled');
            $("#RAheatingboostswitch").addClass('ui-disabled');
            $("#RApumpswitch").addClass('ui-disabled');
            $("#RAdim1Lightswitch").addClass('ui-disabled');
            $("#RAdim2Lightswitch").addClass('ui-disabled');
            $("#RAawningLightswitch").addClass('ui-disabled');
            $("#RAcabinLightswitch").addClass('ui-disabled');
            $("#RAentrylightswitch").addClass('ui-disabled');
            $("#RAheatingmanualswitch").addClass('ui-disabled');
            $("#RAheatingtimerswitch").addClass('ui-disabled');
            $("#RAheatingremoteswitch").addClass('ui-disabled');
            $("#RAheatinggasswitchAlde").addClass('ui-disabled');
            $("#RAheatingelectricswitchAlde").addClass('ui-disabled');
            $("#RAheatingelectricswitchTruma").addClass('ui-disabled');
            $("#RATrumaHeatingOffPopUp").addClass('ui-disabled');
            $("#RAheatinggasswitchWhale").addClass('ui-disabled');
            $("#RAheatingelectricswitchWhale").addClass('ui-disabled');
            $("#RAtankfillheaterswitch").addClass('ui-disabled');
        };
    } else
    { // No connection yet so disable all remoteapp buttons.
        $("#RApowerselectorswitch").addClass('ui-disabled');
        $("#RAheatingboostswitch").addClass('ui-disabled');
        $("#RApumpswitch").addClass('ui-disabled');
        $("#RAdim1Lightswitch").addClass('ui-disabled');
        $("#RAdim2Lightswitch").addClass('ui-disabled');
        $("#RAawningLightswitch").addClass('ui-disabled');
        $("#RAcabinLightswitch").addClass('ui-disabled');
        $("#RAentrylightswitch").addClass('ui-disabled');
        $("#RAheatingmanualswitch").addClass('ui-disabled');
        $("#RAheatingtimerswitch").addClass('ui-disabled');
        $("#RAheatingremoteswitch").addClass('ui-disabled');
        $("#RAheatinggasswitchAlde").addClass('ui-disabled');
        $("#RAheatingelectricswitchAlde").addClass('ui-disabled');
        $("#RAheatingelectricswitchTruma").addClass('ui-disabled');
        $("#RATrumaHeatingOffPopUp").addClass('ui-disabled');
        $("#RAheatinggasswitchWhale").addClass('ui-disabled');
        $("#RAheatingelectricswitchWhale").addClass('ui-disabled');
        $("#RAtankfillheaterswitch").addClass('ui-disabled');
    }
};

function updateRemoteAppswitches() {
    if ((vanstored == "no") || ((VDAssetID == null) || (VDAssetID == ""))) {
        $(".mappingpagebutton").attr('src', "images/Tracking/Mapping_switch_off.png");
        $(".dealerinfobutton").attr('src', "images/Tracking/Dealerpage_switch_off.png");
        $(".history").attr('src', "images/Tracking/Graph_switch_off.png");
        $(".remoteapplevels").attr('src', "images/Tracking/RemoteApp_RemoteLevelsOff.png");
    } else {
        $(".mappingpagebutton").attr('src', "images/Tracking/Mapping_switch_on.png");
        $(".dealerinfobutton").attr('src', "images/Tracking/Dealerpage_switch_on.png");
        $(".history").attr('src', "images/Tracking/Graph_switch_on.png");
        $(".remoteapplevels").attr('src', "images/Tracking/RemoteApp_RemoteLevelsOn.png");
    }
    if (((UDlogin != null) && (UDlogin != "")) && ((UDpassword != null) && (UDpassword != ""))) {
        $(".remoteappbutton").attr('src', "images/Tracking/RemoteApp_switch_on.png");
    } else {
        $(".remoteappbutton").attr('src', "images/Tracking/RemoteApp_switch_off.png");
    };
    if (RApower == 0) {
        $(".RApowerselectorswitch").attr('src', "images/power/power_supply_off_controlpanel.png");
    } else {
        $(".RApowerselectorswitch").attr('src', "images/power/power_supply_on_controlpanel.png");
    };
    if (RAheaterBoost == 0) {
        $(".RAheatingboostswitch").attr('src', "images/heating/heater_timer_off_boost.png");
    } else {
        $(".RAheatingboostswitch").attr('src', "images/heating/heater_timer_on_boost.png");
    };
    if (RAdim1Status == 0) {
        $(".RAdim1Lightswitch").attr('src', "images/lighting/light_switch_off_dimmer.png");
    } else {
        $(".RAdim1Lightswitch").attr('src', "images/lighting/light_switch_on_dimmer.png");
    };
    if (RAdim2Status == 0) {
        $(".RAdim2Lightswitch").attr('src', "images/lighting/light_switch_off_dimmer.png");
    } else {
        $(".RAdim2Lightswitch").attr('src', "images/lighting/light_switch_on_dimmer.png");
    };
    if (RAawnLight == 0) {
        $(".RAawningLightswitch").attr('src', "images/lighting/light_switch_off_awning.png");
    } else {
        $(".RAawningLightswitch").attr('src', "images/lighting/light_switch_on_awning.png");
    };
    if (RAlights == 0) {
        $(".RAcabinLightswitch").attr('src', "images/lighting/light_switch_off_cabin.png");
    } else {
        $(".RAcabinLightswitch").attr('src', "images/lighting/light_switch_on_cabin.png");
    };
    if (RAentrylight == 0) {
        $(".RAentrylightswitch").attr('src', "images/lighting/light_switch_off_entry.png");
    } else {
        $(".RAentrylightswitch").attr('src', "images/lighting/light_switch_on_entry.png");
    };

    if (RemoteConnect == 1) {// We do not update status of the heating switches unless we have previously connected and can assume the values are correct.
        // Switch all 3 switches to off.
        $(".RArefreshswitch").attr('src', "images/heating/RemoteApp_refresh_on.png");
        $(".RAheatingmanualswitch").attr('src', "images/heating/heater_timer_off_manual.png");
        $(".RAheatingtimerswitch").attr('src', "images/heating/heater_timer_off_1day.png");
        $(".RAheatingremoteswitch").attr('src', "images/heating/heater_timer_off_7day.png");
        if (RAheatingMode == 0) {
            $(".RAheatingmanualswitch").attr('src', "images/heating/heater_timer_on_manual.png");
        } else
            if (RAheatingMode == 1) {
                $(".RAheatingtimerswitch").attr('src', "images/heating/heater_timer_on_1day.png");
            } else
                if (RAheatingMode == 2) {
                    $(".RAheatingremoteswitch").attr('src', "images/heating/heater_timer_on_7day.png");
                };
    }
    else
    {// We have not connected previously so set all heater status switches to off to not give user false impression of a connection.
        $(".RArefreshswitch").attr('src', "images/heating/RemoteApp_refresh_off.png");
        $(".RAheatingmanualswitch").attr('src', "images/heating/heater_timer_off_manual.png");
        $(".RAheatingtimerswitch").attr('src', "images/heating/heater_timer_off_1day.png");
        $(".RAheatingremoteswitch").attr('src', "images/heating/heater_timer_off_7day.png");
    }

    if (RAvehicleType == 1) {
        if (RATHeaters == 0) {
            $("#TankHeater1").hide();
        } else {
            $("#TankHeater1").show();
            if (RAfill_heaters == 0) {
                $(".RAtankfillheaterswitch").attr('src', "images/water/water_switch_off_tankheater.png");
            } else {
                $(".RAtankfillheaterswitch").attr('src', "images/water/water_switch_on_tankheater.png");
            };
        }
    } else {
        $("#TankHeater1").hide();
    };

    if (RAHeat == 0) {
        // No heating in the vehicle so remove all heating buttons & Status Bars
        $("#Boost1").hide();
        $("#Alde1").hide();
        $("#Alde2").hide();
        $("#Truma1").hide();
        $("#Truma2").hide();
        $("#Whale1").hide();
        $("#Whale2").hide();
        $("#manualswitch").hide();
        $("#timerswitch").hide();
        $("#remoteswitch").hide();
        $("#RAheating_Status").hide();
        $("#RAWhale_Status").hide();
    } else
        if (RAHeat == 1) {
            // Alde Heating system found display Alde specific Buttons Only.
            $("#StatusPopUPHeatingName").html("Alde Heating System");
            $("#RAheating_Status").show();
            $("#Truma1").hide();
            $("#Truma2").hide();
            $("#Whale1").hide();
            $("#Whale2").hide();
            $("#RAWhale_Status").hide();
            if (RAHeatingNow < 5) {
                $(".RAheating_status").attr('src', "images/heating/heating_stopped.png");
            } else {
                $(".RAheating_status").attr('src', "images/heating/heating_running.png");
            }
            if (RAHotWaterNow < 1) {
                $(".RAwater_heating_status").attr('src', "images/heating/heating_stopped.png");
            } else {
                $(".RAwater_heating_status").attr('src', "images/heating/heating_running.png");
            }

            $("#manualswitch").show();
            $("#timerswitch").show();
            $("#remoteswitch").show();
            $("#Boost1").show();
            $("#Alde1").show();
            $("#Alde2").show();
            if (RAGas == 0) {
                $(".RAheatinggasswitchAlde").attr('src', "images/heating/heating_power_off_gas.png");
            } else {
                $(".RAheatinggasswitchAlde").attr('src', "images/heating/heating_power_on_gas.png");
            };
            if (RAElectric == 0) {
                $(".RAheatingelectricswitchAlde").attr('src', "images/heating/heating_power_off_3kw.png");
            } else if (RAElectric == 1) {
                $(".RAheatingelectricswitchAlde").attr('src', "images/heating/heating_power_on_1kw.png");
            } else if (RAElectric == 2) {
                $(".RAheatingelectricswitchAlde").attr('src', "images/heating/heating_power_on_2kw.png");
            } else if (RAElectric == 3) {
                $(".RAheatingelectricswitchAlde").attr('src', "images/heating/heating_power_on_3kw.png");
            };
        } else
            if (RAHeat == 2) {
                // Truma Heating system found display Truma specific Buttons Only.
                $("#StatusPopUPHeatingName").html("Truma Heating System");
                $("#RAheating_Status").show();
                $("#Alde1").hide();
                $("#Alde2").hide();
                $("#Whale1").hide();
                $("#Whale2").hide();
                $("#RAWhale_Status").hide();
                if (RAHeatingNow < 5) {
                    $(".RAheating_status").attr('src', "images/heating/heating_stopped.png");
                } else {
                    $(".RAheating_status").attr('src', "images/heating/heating_running.png");
                }
                if (RAHotWaterNow < 1) {
                    $(".RAwater_heating_status").attr('src', "images/heating/heating_stopped.png");
                } else {
                    $(".RAwater_heating_status").attr('src', "images/heating/heating_running.png");
                }

                $("#manualswitch").show();
                $("#timerswitch").show();
                $("#remoteswitch").show();
                $("#Boost1").show();
                $("#Truma1").show();
                $("#Truma2").show();
                if (RAElectric == 0) {
                    $(".RAheatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_gas.png");
                } else if (RAElectric == 1) {
                    $(".RAheatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_mix1.png");
                } else if (RAElectric == 2) {
                    $(".RAheatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_mix2.png");
                } else if (RAElectric == 3) {
                    $(".RAheatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_electric1.png");
                } else if (RAElectric == 4) {
                    $(".RAheatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_electric2.png");
                };
                if (RAheaterBoost == 0) {
                    if (RAheatingMode == 1 && (RAHeatingNow > 4 || RAHotWaterNow > 0)) {
                        $("#RATrumaHeatingOffPopUp").removeClass('ui-disabled'); // This button is always disabled the only time we enable it is within here, its operation is totally different to all other buttons so the enabling of the button only happens within here.
                        $(".RATrumaHeatingOffPopUp").attr('src', "images/heating/Truma/heating_stopped_on.png");
                    } else {
                        $(".RATrumaHeatingOffPopUp").attr('src', "images/heating/Truma/heating_stopped_off.png");
                    };
                }
            } else
                if (RAHeat == 3) {
                    $("#RAWhale_Status").show();
                    $("#RAheating_Status").hide();
                    $("#Alde1").hide();
                    $("#Alde2").hide();
                    $("#Truma1").hide();
                    $("#Truma2").hide();
                    if (RAAhMainsPresent == 0) {
                        $(".RAwhale_mains_present_air").attr('src', "images/heating/Whale/StatusGraphics/Whale_Mains_Present_Off.png");
                    } else {
                        $(".RAwhale_mains_present_air").attr('src', "images/heating/Whale/StatusGraphics/Whale_Mains_Present_On.png");
                    }
                    if (RAAhFlamePresent == 0) {
                        $(".RAwhale_flame_present_air").attr('src', "images/heating/Whale/StatusGraphics/Whale_Flame_Present_Off.png");
                    } else {
                        $(".RAwhale_flame_present_air").attr('src', "images/heating/Whale/StatusGraphics/Whale_Flame_Present_On.png");
                    }
                    if (RAHeatingNow < 5) {
                        $(".RAwhale_air_heating_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_stopped.png");
                    } else {
                        $(".RAwhale_air_heating_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_running.png");
                    }
                    if ((RAHeatingError == 0) || ((RAHeatingError < 0) & (RAHeatingError > 15))) {
                        $(".RAwhale_air_error_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_Status_OK.png");
                    } else {
                        $(".RAwhale_air_error_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_Status_" + RAHeatingError + ".png");
                    }

                    if (RAWhMainsPresent == 0) {
                        $(".RAwhale_mains_present_water").attr('src', "images/heating/Whale/StatusGraphics/Whale_Mains_Present_Off.png");
                    } else {
                        $(".RAwhale_mains_present_water").attr('src', "images/heating/Whale/StatusGraphics/Whale_Mains_Present_On.png");
                    }
                    if (RAWhFlamePresent == 0) {
                        $(".RAwhale_flame_present_water").attr('src', "images/heating/Whale/StatusGraphics/Whale_Flame_Present_Off.png");
                    } else {
                        $(".RAwhale_flame_present_water").attr('src', "images/heating/Whale/StatusGraphics/Whale_Flame_Present_On.png");
                    }
                    if (RAHotWaterNow < 1) {
                        $(".RAwhale_water_heating_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_stopped.png");
                    } else {
                        $(".RAwhale_water_heating_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_running.png");
                    }
                    if ((RAHotWaterError == 0) || ((RAHotWaterError < 0) & (RAHotWaterError > 2))) {
                        $(".RAwhale_water_error_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_Status_OK.png");
                    } else {
                        $(".RAwhale_water_error_status").attr('src', "images/heating/Whale/StatusGraphics/Whale_Status_" + RAHotWaterError + ".png");
                    }

                    $("#manualswitch").show();
                    $("#timerswitch").show();
                    $("#remoteswitch").show();
                    $("#Boost1").show();
                    $("#Whale1").show();
                    $("#Whale2").show();
                    if (RAGas == 0) {
                        $(".RAheatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_off.png");
                    } else if (RAGas == 1) {
                        $(".RAheatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_fan.png");
                    } else if (RAGas == 2) {
                        $(".RAheatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_gas.png");
                    } else if (RAGas == 3) {
                        $(".RAheatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric1.png");
                    } else if (RAGas == 4) {
                        $(".RAheatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric2.png");
                    } else if (RAGas == 5) {
                        $(".RAheatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric3.png");
                    };
                    if (RAElectric == 0) {
                        $(".RAheatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_off.png");
                    } else if (RAElectric == 1) {
                        $(".RAheatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_gas.png");
                    } else if (RAElectric == 2) {
                        $(".RAheatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric1.png");
                    } else if (RAElectric == 3) {
                        $(".RAheatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric2.png");
                    } else if (RAElectric == 4) {
                        $(".RAheatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix1.png");
                    } else if (RAElectric == 5) {
                        $(".RAheatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix2.png");
                    };
                };
};

function RAheatingBoostStart() {
    AssetID = VDAssetID;
    RABoostHeat = $("#RAtemp_range_boost").val();
    RABoostWater = $("#RAwater_timer_boost").val();
    RABoostTime = $("#RAhour_timer_boost").val();
    if ((RABoostHeat != 4) || (RABoostWater != 0)) {
        // Stops heating boost from switching on if the user does not set a temp or water temp.
        //RAheaterBoost = 1;
        RAtransmitStatus = transmitID11SwitchPress;
        //updateRemoteAppswitches();
        RemoteAppButtonsDisableEnable();
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        $("#RAHeatingBoostPopupDialog").popup("close");
        RAwrite_to_CAN_CP_switches(AssetID, ID11PressLevels, 5); // Update ID11 with new Boost values and then set up command 5 to perform next Switch press for ID 11 after confirmation.
    } else { $("#RAHeatingBoostPopupDialog").popup("close"); };
};

function RAheatingBoostFinish() {
    AssetID = VDAssetID;
    //RAheaterBoost = 0;
    RAtransmitStatus = transmitID11SwitchPress;
    //updateRemoteAppswitches();
    RemoteAppButtonsDisableEnable();
    RAshowdelaytimer("tracking", "Communicating with Vehicle...");
    RAcloseTimers();
    RAwrite_to_CAN_CP_switches(AssetID, ID11pressHeatingBoostOnOff, 2);
};

function RAheatingBoost() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus > 0) {
        // do nothing ??
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        if (RAheaterBoost == 0) {
            if (RAHeat == 1) {
                RAheatingBoostAlde();
            } else
                if (RAHeat == 2) {
                    RAheatingBoostTruma();
                } else
                    if (RAHeat == 3) {
                        RAheatingBoostWhale();
                    };
        } else {
            if (RAHeat == 1) {
                RAheatingBoostFinishAlde();
            } else
                if (RAHeat == 2) {
                    RAheatingBoostFinishTruma();
                } else
                    if (RAHeat == 3) {
                        RAheatingBoostFinishWhale();
                    };
        };
    };
};

// Alde Heating Controls
function RAheatingBoostAlde() {
    $(".nosupplymessageAlde").hide();
    $(".nosettingsmessageAlde").hide();
            $("#RAwater_timer_boostAlde").removeClass('ui-disabled');
            $("#RAtemp_range_boostAlde").removeClass('ui-disabled');
            RABoostGas = RAGas;
            RABoostElectric = RAElectric;
            if ((RABoostGas == 0) && (RABoostElectric == 0)) {
                $("#RAtemp_range_boostAlde").val(4);
                $("#RAtemp_range_boostAlde").selectmenu("refresh", true);
                $("#RAtemp_range_boostAlde").addClass('ui-disabled');
                $("#RAwater_timer_boostAlde").val(0);
                $("#RAwater_timer_boostAlde").selectmenu("refresh", true);
                $("#RAwater_timer_boostAlde").addClass('ui-disabled');
            }
            if (RAGas == 0) {
                $(".RAboost_gas_Alde").attr('src', "images/heating/heating_power_off_gas.png");
            } else {
                $(".RAboost_gas_Alde").attr('src', "images/heating/heating_power_on_gas.png");
            };
            if (RAElectric == 0) {
                $(".RAboost_eletric_Alde").attr('src', "images/heating/heating_power_off_3kw.png");
            } else if (RAElectric == 1) {
                $(".RAboost_eletric_Alde").attr('src', "images/heating/heating_power_on_1kw.png");
            } else if (RAElectric == 2) {
                $(".RAboost_eletric_Alde").attr('src', "images/heating/heating_power_on_2kw.png");
            } else if (RAElectric == 3) {
                $(".RAboost_eletric_Alde").attr('src', "images/heating/heating_power_on_3kw.png");
            };
            $("#RAHeatingBoostPopupDialogAlde").popup("open");
};

function RAheatingBoostStartAlde() {
    $(".nosupplymessageAlde").hide();
    $(".nosettingsmessageAlde").hide();
    AssetID = VDAssetID;
    RABoostHeat = $("#RAtemp_range_boostAlde").val();
    RABoostWater = $("#RAwater_timer_boostAlde").val();
    RABoostTime = $("#RAhour_timer_boostAlde").val();
    if ((RABoostElectric == 0) && (RABoostGas == 0)) {
        // If neither Power Supply is selected then do not continue.
        $(".nosupplymessageAlde").show();
        //$("#RAHeatingBoostPopupDialogAlde").popup("open");
    } else
    if ((RABoostHeat != 4) || (RABoostWater != 0)) {
        // Stops heating boost from switching on if the user does not set a temp or water temp.
        RAGas = RABoostGas;
        RAElectric = RABoostElectric;
        RAtransmitStatus = transmitID11SwitchPress;
        $("#RAHeatingBoostPopupDialogAlde").popup("close");
        RAheatingMode = 1; // Switch Heater into Timed heating Mode.
        RAId175WriteSettings(10); // First in a chain of commands to commence heating boost, Option 10 is to switch heater into Timer Mode before heating boost. 
    }
    else
    {
        $(".nosettingsmessageAlde").show();
        //$("#RAHeatingBoostPopupDialogAlde").popup("open");
    };
};

function RAheatingBoostFinishAlde() {
    AssetID = VDAssetID;
    //RAheaterBoost = 0;
    RAtransmitStatus = transmitID11SwitchPress;
    //updateRemoteAppswitches();
    RemoteAppButtonsDisableEnable();
    RAshowdelaytimer("tracking", "Communicating with Vehicle...");
    RAcloseTimers();
    RAwrite_to_CAN_CP_switches(AssetID, ID11pressHeatingBoostOnOff, 1); // 06/03/17 - changed to 1 to chain onto an update command to ensure user gets updated status after boost off sent.
};

function RAboostGasAlde() {
    $("#RAtemp_range_boostAlde").removeClass('ui-disabled');
    $("#RAwater_timer_boostAlde").removeClass('ui-disabled');
    RABoostGas++;
    if (RABoostGas > 1) { RABoostGas = 0 };
    if ((RABoostGas == 0) && (RABoostElectric == 0)) {
        $("#RAtemp_range_boostAlde").val(4);
        $("#RAtemp_range_boostAlde").selectmenu("refresh", true);
        $("#RAtemp_range_boostAlde").addClass('ui-disabled');
        $("#RAwater_timer_boostAlde").val(0);
        $("#RAwater_timer_boostAlde").selectmenu("refresh", true);
        $("#RAwater_timer_boostAlde").addClass('ui-disabled');
    }
    if (RABoostGas == 0) {
        $(".RAboost_gas_Alde").attr('src', "images/heating/heating_power_off_gas.png");
    } else {
        $(".RAboost_gas_Alde").attr('src', "images/heating/heating_power_on_gas.png");
    };
}

function RAboostElectricAlde() {
    $("#RAtemp_range_boostAlde").removeClass('ui-disabled');
    $("#RAwater_timer_boostAlde").removeClass('ui-disabled');
    RABoostElectric++;
    if (RABoostElectric > 3) { RABoostElectric = 0 };
    if ((RABoostGas == 0) && (RABoostElectric == 0)) {
        $("#RAtemp_range_boostAlde").val(4);
        $("#RAtemp_range_boostAlde").selectmenu("refresh", true);
        $("#RAtemp_range_boostAlde").addClass('ui-disabled');
        $("#RAwater_timer_boostAlde").val(0);
        $("#RAwater_timer_boostAlde").selectmenu("refresh", true);
        $("#RAwater_timer_boostAlde").addClass('ui-disabled');
    }
    if (RABoostElectric == 0) {
        $(".RAboost_eletric_Alde").attr('src', "images/heating/heating_power_off_3kw.png");
    } else if (RABoostElectric == 1) {
        $(".RAboost_eletric_Alde").attr('src', "images/heating/heating_power_on_1kw.png");
    } else if (RABoostElectric == 2) {
        $(".RAboost_eletric_Alde").attr('src', "images/heating/heating_power_on_2kw.png");
    } else if (RABoostElectric == 3) {
        $(".RAboost_eletric_Alde").attr('src', "images/heating/heating_power_on_3kw.png");
    };
};

function RAheatingGasAlde() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus == 1) {
        // Do Nothing
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        window.clearTimeout(heatingButtonTimer);
        RAtransmitStatus = 2;
        if (RAGas == 0) {
            RAGas = 1;
        } else {
            RAGas = 0;
        };
        if (RAGas == 0) {
            $(".RAheatinggasswitchAlde").attr('src', "images/heating/heating_power_off_gas.png");
        } else {
            $(".RAheatinggasswitchAlde").attr('src', "images/heating/heating_power_on_gas.png");
        };
        heatingButtonTimer = window.setTimeout(function () { RAtransmitStatus = 1; RAId173WriteSettings(2); }, 1000);
    };
};

function RAheatingElectricAlde() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus == 1) {
        // Do Nothing
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        window.clearTimeout(heatingButtonTimer);
        RAtransmitStatus = 2;
        if (RAElectric == 0) {
            RAElectric = 1;
        } else if (RAElectric == 1) {
            RAElectric = 2;
        } else if (RAElectric == 2) {
            RAElectric = 3;
        } else {
            RAElectric = 0;
        };
        if (RAElectric == 0) {
            $(".RAheatingelectricswitchAlde").attr('src', "images/heating/heating_power_off_3kw.png");
        } else if (RAElectric == 1) {
            $(".RAheatingelectricswitchAlde").attr('src', "images/heating/heating_power_on_1kw.png");
        } else if (RAElectric == 2) {
            $(".RAheatingelectricswitchAlde").attr('src', "images/heating/heating_power_on_2kw.png");
        } else if (RAElectric == 3) {
            $(".RAheatingelectricswitchAlde").attr('src', "images/heating/heating_power_on_3kw.png");
        };
        heatingButtonTimer = window.setTimeout(function () { RAtransmitStatus = 1; RAId173WriteSettings(2); }, 1000);
    };
};

// Truma Heating Controls
function RAheatingBoostTruma() {
    $(".nosettingsmessageTruma").hide();
            RABoostElectric = RAElectric;
            if (RABoostElectric == 0) {
                $(".RAboost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_gas.png");
            } else if (RABoostElectric == 1) {
                $(".RAboost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_mix1.png");
            } else if (RABoostElectric == 2) {
                $(".RAboost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_mix2.png");
            } else if (RABoostElectric == 3) {
                $(".RAboost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_electric1.png");
            } else if (RABoostElectric == 4) {
                $(".RAboost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_electric2.png");
            };
            $("#RAHeatingBoostPopupDialogTruma").popup("open");
};

function RAheatingBoostStartTruma() {
    $(".nosettingsmessageTruma").hide();
    AssetID = VDAssetID;
    RABoostHeat = $("#RAtemp_range_boostTruma").val();
    RABoostWater = $("#RAwater_timer_boostTruma").val();
    RABoostTime = $("#RAhour_timer_boostTruma").val();
    if ((RABoostHeat != 4) || (RABoostWater != 0)) {
        // Stops heating boost from switching on if the user does not set a temp or water temp.
        RAElectric = RABoostElectric;
        RAtransmitStatus = transmitID11SwitchPress;
        $("#RAHeatingBoostPopupDialogTruma").popup("close");
        RAheatingMode = 1; // Switch Heater into Timed heating Mode.
        RAId175WriteSettings(10); // First in a chain of commands to commence heating boost, Option 10 is to switch heater into Timer Mode before heating boost.  
    } else {
        $(".nosettingsmessageTruma").show();
        //$("#RAHeatingBoostPopupDialogTruma").popup("close");
    };
};

function RAheatingBoostFinishTruma() {
    AssetID = VDAssetID;
    RAtransmitStatus = transmitID11SwitchPress;
    RemoteAppButtonsDisableEnable();
    RAshowdelaytimer("tracking", "Communicating with Vehicle...");
    RAcloseTimers();
    RAwrite_to_CAN_CP_switches(AssetID, ID11pressHeatingBoostOnOff, 1);  // 06/03/17 - changed to 1 to chain onto an update command to ensure user gets updated status after boost off sent.
};

function RAboostElectricTruma() {
    RABoostElectric++;
    if (RABoostElectric > 4) { RABoostElectric = 0 };
    if (RABoostElectric == 0) {
        $(".RAboost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_gas.png");
    } else if (RABoostElectric == 1) {
        $(".RAboost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_mix1.png");
    } else if (RABoostElectric == 2) {
        $(".RAboost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_mix2.png");
    } else if (RABoostElectric == 3) {
        $(".RAboost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_electric1.png");
    } else if (RABoostElectric == 4) {
        $(".RAboost_eletric_Truma").attr('src', "images/heating/Truma/electric_energy_electric2.png");
    };
}

function RAheatingElectricTruma() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus == 1) {
        // Do Nothing
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        window.clearTimeout(heatingButtonTimer);
        RAtransmitStatus = 2;
        if (RAElectric == 0) {
            RAElectric = 1;
        } else if (RAElectric == 1) {
            RAElectric = 2;
        } else if (RAElectric == 2) {
            RAElectric = 3;
        } else if (RAElectric == 3) {
            RAElectric = 4;
        } else {
            RAElectric = 0;
        };
        if (RAElectric == 0) {
            $(".RAheatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_gas.png");
        } else if (RAElectric == 1) {
            $(".RAheatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_mix1.png");
        } else if (RAElectric == 2) {
            $(".RAheatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_mix2.png");
        } else if (RAElectric == 3) {
            $(".RAheatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_electric1.png");
        } else if (RAElectric == 4) {
            $(".RAheatingelectricswitchTruma").attr('src', "images/heating/Truma/electric_energy_electric2.png");
        };
        heatingButtonTimer = window.setTimeout(function () { RAtransmitStatus = 1; RAId173WriteSettings(2); }, 1000);
    };
};

function RATrumaHeatingOffPopUpOpen() {
    $("#RATrumaHeatingPopUp").popup("open");
};

function RATrumaHeatingOffSwitch() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus == 1) {
        // Do Nothing
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        window.clearTimeout(heatingButtonTimer);
        RAtransmitStatus = 1;
        RemoteAppButtonsDisableEnable();
        $("#RATrumaHeatingPopUp").popup("close");
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAwrite_heating_room_temperature_from_PSU(AssetID, 11); // New Message type 11 to fire next heating update.
    };
}


// Whale Heating Controls
function RAheatingBoostWhale() {
    $(".nosettingsmessageWhale").hide();
            $("#RAwater_timer_boostWhale").removeClass('ui-disabled');
            $("#RAtemp_range_boostWhale").removeClass('ui-disabled');
            RABoostGas = RAGas;
            if (RABoostGas == 0) {
                $("#RAtemp_range_boostWhale").val(4);
                $("#RAtemp_range_boostWhale").selectmenu("refresh", true);
                $("#RAtemp_range_boostWhale").addClass('ui-disabled');
                $(".RAboost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_off.png");
            } else if (RABoostGas == 1) {
                $(".RAboost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_fan.png");
            } else if (RABoostGas == 2) {
                $(".RAboost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_gas.png");
            } else if (RABoostGas == 3) {
                $(".RAboost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric1.png");
            } else if (RABoostGas == 4) {
                $(".RAboost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric2.png");
            } else if (RABoostGas == 5) {
                $(".RAboost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric3.png");
            };
            RABoostElectric = RAElectric;
            if (RABoostElectric == 0) {
                $("#RAwater_timer_boostWhale").val(0);
                $("#RAwater_timer_boostWhale").selectmenu("refresh", true);
                $("#RAwater_timer_boostWhale").addClass('ui-disabled');
                $(".RAboost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_off.png");
            } else if (RABoostElectric == 1) {
                $(".RAboost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_gas.png");
            } else if (RABoostElectric == 2) {
                $(".RAboost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric1.png");
            } else if (RABoostElectric == 3) {
                $(".RAboost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric2.png");
            } else if (RABoostElectric == 4) {
                $(".RAboost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix1.png");
            } else if (RABoostElectric == 5) {
                $(".RAboost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix2.png");
            };
            $("#RAHeatingBoostPopupDialogWhale").popup("open");
};

function RAheatingBoostStartWhale() {
    checkBLEStatus();
    $(".nosettingsmessageWhale").hide();
    AssetID = VDAssetID;
    RABoostHeat = $("#RAtemp_range_boostWhale").val();
    RABoostWater = $("#RAwater_timer_boostWhale").val();
    RABoostTime = $("#RAhour_timer_boostWhale").val();
    if ((RABoostHeat != 4) || (RABoostWater != 0)) {
        // Stops heating boost from switching on if the user does not set a temp or water temp.
        RAGas = RABoostGas;
        RAElectric = RABoostElectric;
        RAtransmitStatus = transmitID11SwitchPress;
        $("#RAHeatingBoostPopupDialogWhale").popup("close");
        RAheatingMode = 1; // Switch Heater into Timed heating Mode.
        RAId175WriteSettings(10); // First in a chain of commands to commence heating boost, Option 10 is to switch heater into Timer Mode before heating boost. 
    } else {
        $(".nosettingsmessageWhale").show();
    };
};

function RAheatingBoostFinishWhale() {
    checkBLEStatus();
    AssetID = VDAssetID;
    RAtransmitStatus = transmitID11SwitchPress;
    RemoteAppButtonsDisableEnable();
    RAshowdelaytimer("tracking", "Communicating with Vehicle...");
    RAcloseTimers();
    RAwrite_to_CAN_CP_switches(AssetID, ID11pressHeatingBoostOnOff, 1); // 06/03/17 - changed to 1 to chain onto an update command to ensure user gets updated status after boost off sent.
};

function RAboostGasWhale() {
    $("#RAtemp_range_boostWhale").removeClass('ui-disabled');
    RABoostGas++;
    if (RABoostGas > 5) { RABoostGas = 0 };
    if (RABoostGas == 0) {
        $("#RAtemp_range_boostWhale").val(4);
        $("#RAtemp_range_boostWhale").selectmenu("refresh", true);
        $("#RAtemp_range_boostWhale").addClass('ui-disabled');
        $(".RAboost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_off.png");
    } else if (RABoostGas == 1) {
        $(".RAboost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_fan.png");
    } else if (RABoostGas == 2) {
        $(".RAboost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_gas.png");
    } else if (RABoostGas == 3) {
        $(".RAboost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric1.png");
    } else if (RABoostGas == 4) {
        $(".RAboost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric2.png");
    } else if (RABoostGas == 5) {
        $(".RAboost_gas_Whale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric3.png");
    };
}

function RAboostElectricWhale() {
    $("#RAwater_timer_boostWhale").removeClass('ui-disabled');
    RABoostElectric++;
    if (RABoostElectric > 5) { RABoostElectric = 0 };
    if (RABoostElectric == 0) {
        $("#RAwater_timer_boostWhale").val(0);
        $("#RAwater_timer_boostWhale").selectmenu("refresh", true);
        $("#RAwater_timer_boostWhale").addClass('ui-disabled');
        $(".RAboost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_off.png");
    } else if (RABoostElectric == 1) {
        $(".RAboost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_gas.png");
    } else if (RABoostElectric == 2) {
        $(".RAboost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric1.png");
    } else if (RABoostElectric == 3) {
        $(".RAboost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric2.png");
    } else if (RABoostElectric == 4) {
        $(".RAboost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix1.png");
    } else if (RABoostElectric == 5) {
        $(".RAboost_eletric_Whale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix2.png");
    };
}

function RAheatingGasWhale() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus == 1) {
        // Do Nothing
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        window.clearTimeout(heatingButtonTimer);
        RAtransmitStatus = 2;
        if (RAGas == 0) {
            RAGas = 1;
        } else if (RAGas == 1) {
            RAGas = 2;
        } else if (RAGas == 2) {
            RAGas = 3;
        } else if (RAGas == 3) {
            RAGas = 4;
        } else if (RAGas == 4) {
            RAGas = 5;
        } else if (RAGas == 5) {
            RAGas = 0;
        };
        if (RAGas == 0) {
            $(".RAheatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_off.png");
        } else if (RAGas == 1) {
            $(".RAheatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_fan.png");
        } else if (RAGas == 2) {
            $(".RAheatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_gas.png");
        } else if (RAGas == 3) {
            $(".RAheatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric1.png");
        } else if (RAGas == 4) {
            $(".RAheatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric2.png");
        } else if (RAGas == 5) {
            $(".RAheatinggasswitchWhale").attr('src', "images/heating/Whale/AirHeaterEnergy/gas_air_energy_electric3.png");
        };
        heatingButtonTimer = window.setTimeout(function () { RAtransmitStatus = 1; RAId173WriteSettings(2); }, 1000);
    };
};

function RAheatingElectricWhale() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus == 1) {
        // Do Nothing
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        window.clearTimeout(heatingButtonTimer);
        RAtransmitStatus = 2;
        if (RAElectric == 0) {
            RAElectric = 1;
        } else if (RAElectric == 1) {
            RAElectric = 2;
        } else if (RAElectric == 2) {
            RAElectric = 3;
        } else if (RAElectric == 3) {
            RAElectric = 4;
        } else if (RAElectric == 4) {
            RAElectric = 5;
        } else if (RAElectric == 5) {
            RAElectric = 0;
        };
        if (RAElectric == 0) {
            $(".RAheatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_off.png");
        } else if (RAElectric == 1) {
            $(".RAheatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_gas.png");
        } else if (RAElectric == 2) {
            $(".RAheatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric1.png");
        } else if (RAElectric == 3) {
            $(".RAheatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_electric2.png");
        } else if (RAElectric == 4) {
            $(".RAheatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix1.png");
        } else if (RAElectric == 5) {
            $(".RAheatingelectricswitchWhale").attr('src', "images/heating/Whale/WaterHeaterEnergy/electric_water_energy_mix2.png");
        };
        heatingButtonTimer = window.setTimeout(function () { RAtransmitStatus = 1; RAId173WriteSettings(2); }, 1000);
    };
};

function RAStatusPopUpWhale() {
    RAHeating_Error_Status.innerHTML = "";
    RAWater_Error_Status.innerHTML = "";
    if (RAHotWaterError === 0) {
        RAWater_Error_Status.innerHTML = "<b>System is Fine.</b>";
    } else if (RAHotWaterError === 1) {
        RAWater_Error_Status.innerHTML = "<b>Ignition fault (1)</b>" + "<br/>Check gas supply making sure there is gas in the bottle and no blockage in the gas line." + ResetClear;
    } else if (RAHotWaterError === 2) {
        RAWater_Error_Status.innerHTML = "<b>Gas overheat fault (2)</b>" + "<br/>Check water supply. Allow the heater 5 to 10 mins to cool before clearing the lockout." + ResetClear;
    } else if (RAHotWaterError === 3) {
        RAWater_Error_Status.innerHTML = "<b>Electric overheat fault (3)</b>" + "<br/>Check water supply. Allow the heater 5 to 10 mins to cool before clearing the lockout." + ResetClear;
    } else if (RAHotWaterError === 4) {
        RAWater_Error_Status.innerHTML = "<b>Supply voltage fault (4)</b>" + "<br/>Check the power supply. The voltage at the heater should be between 10V-15V." + DCClear;
    } else if (RAHotWaterError === 6) {
        RAWater_Error_Status.innerHTML = "<b>Internal fault (6)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
    } else if (RAHotWaterError === 7) {
        RAWater_Error_Status.innerHTML = "<b>Internal fault (7)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
    } else if (RAHotWaterError === 8) {
        RAWater_Error_Status.innerHTML = "<b>Internal fault (8)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
    } else if (RAHotWaterError === 9) {
        RAWater_Error_Status.innerHTML = "<b>Internal fault (9)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
    } else if (RAHotWaterError === 10) {
        RAWater_Error_Status.innerHTML = "<b>Internal fault (10)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
    } else if (RAHotWaterError === 15) {
        RAWater_Error_Status.innerHTML = "<b>General fault (15)</b>" + "<br/>Two faults have occurred at the same time OR five or more lockout clearing attempts have been unsuccessful." + ResetOnlyClear;
    } else {
        RAWater_Error_Status.innerHTML = "<b>Unknown Error Reported from System Code:- " + RAHotWaterError + " </b>";
    }

    if (RAHeatingError === 0) {
        RAHeating_Error_Status.innerHTML = "<b>System is Fine.</b>";
    } else if (RAHeatingError === 1) {
        RAHeating_Error_Status.innerHTML = "<b>Ignition fault (1)</b>" + "<br/>Check gas supply making sure there is gas in the bottle and no blockage in the gas line." + DCClear;
    } else if (RAHeatingError === 2) {
        RAHeating_Error_Status.innerHTML = "<b>Gas overheat fault (2)</b>" + "<br/>Check the air ducts and vents are not blocked or restricted. Wait at least 5 to 10 minutes to allow the Air Heater to cool before clearing the lockout." + ResetClear;
    } else if (RAHeatingError === 3) {
        RAHeating_Error_Status.innerHTML = "<b>Electric overheat fault (3)</b>" + "<br/>Check the air ducts and vents are not blocked or restricted. Wait at least 5 to 10 minutes to allow the Air Heater to cool before clearing the lockout." + ResetClear;
    } else if (RAHeatingError === 4) {
        RAHeating_Error_Status.innerHTML = "<b>Supply voltage fault (4)</b>" + "<br/>Check the power supply. The voltage at the heater should be between 10V-15V for the low electric setting and between 11.5V-15V for the other settings." + DCClear;
    } else if (RAHeatingError === 5) {
        RAHeating_Error_Status.innerHTML = "<b>Air pressure fault (5)</b>" + "<br/>Check combustion air inlet flue and exhaust flue for blockages." + DCClear;
    } else if (RAHeatingError === 6) {
        RAHeating_Error_Status.innerHTML = "<b>Internal fault (6)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
    } else if (RAHeatingError === 7) {
        RAHeating_Error_Status.innerHTML = "<b>Internal fault (7)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
    } else if (RAHeatingError === 8) {
        RAHeating_Error_Status.innerHTML = "<b>Internal fault (8)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
    } else if (RAHeatingError === 9) {
        RAHeating_Error_Status.innerHTML = "<b>Internal fault (9)</b>" + "Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
    } else if (RAHeatingError === 10) {
        RAHeating_Error_Status.innerHTML = "<b>Internal fault (10)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
    } else if (RAHeatingError === 11) {
        RAHeating_Error_Status.innerHTML = "<b>Internal fault (11)</b>" + "<br/>Please contact Whale Support on +44 (0)845 217 2933." + DCClear;
    } else if (RAHeatingError === 15) {
        RAHeating_Error_Status.innerHTML = "<b>General fault (15)</b>" + "<br/>Two faults have occurred at the same time OR five or more lockout clearing attempts have been unsuccessful." + ResetOnlyClear;
    } else {
        RAHeating_Error_Status.innerHTML = "<b>Unknown Error Reported from System Code:- " + RAHeatingError + " </b>";
    }
    $("#RAStatusPopupDialogWhale").popup("open");
};

// Rest of remote controls for all options.
function RATankFillHeatersControl() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus > 0) {
        // Do Nothing
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        if (RAfill_heaters == 0) {
            // Do Nothing
        } else {
            // Do Nothing
        };
        RAtransmitStatus = 1;
        RemoteAppButtonsDisableEnable();
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAwrite_to_CAN_CP_switches(AssetID, ID11pressTankFill_HeaterOnOff, 2)
    };
};

function RARefreshStatus() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if ((vanstored == "no") || ((VDAssetID == null) || (VDAssetID == ""))) {
        navigator.notification.alert(
    'Please check your account details and ensure your vehicle is selected on the Accounts Page.',  // message
    alertDismissed,         // callback
    'Swift Command',            // title
    'Done'                  // buttonName
);
        return;
    };

    if (RAtransmitStatus > 0) {
        // do nothing
    } else {
        RAtransmitStatus = 1;
        //updateRemoteAppswitches();
        RemoteAppButtonsDisableEnable();
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAwrite_to_CAN_CP_switches(AssetID, ID11pressSendBulkData, 2);  // Ask Unit to update us of its status.
        RemoteConnect = 1;
    }
}

function RAPowerSelector() {
    checkBLEStatus();
    AssetID = VDAssetID;

    if (RAtransmitStatus > 0) {
        // do nothing
    } else {
        RAtransmitStatus = 1;
        //updateRemoteAppswitches();
        RemoteAppButtonsDisableEnable();
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
            RAwrite_to_CAN_CP_switches(AssetID, ID11pressPowerOnOff, 2)
    };
}

function RAheatingManual() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus > 0) {
        // Do Nothing
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        if (RAheatingMode == 0) {
            // do nothing it is already Manual
        } else {
            RAtransmitStatus = 1;
            RAheatingMode = 0;
            RAId175WriteSettings(2);
        };
    };
};

function RAheatingTimer() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus > 0) {
        // Do Nothing
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        if (RAheatingMode == 1) {
            // do nothing it is already in timed mode
        } else {
            RAtransmitStatus = 1;
            RAheatingMode = 1;
            RAId175WriteSettings(2);
        };
    };
};

function RAheatingRemote() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus > 0) {
        // Do Nothing
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        if (RAheatingMode == 2) {
            // do nothing it is already in remote mode
        } else {
            RAtransmitStatus = 1;
            RAheatingMode = 2;
            RAId175WriteSettings(2);
        };
    };
};

//function RApumpSwitchControl() {
//    checkBLEStatus();
//    AssetID = VDAssetID;
//    if (RAtransmitStatus > 0) {
//        // Do Nothing
//    } else if (RApower == 0) {
//        // Do Nothing
//    } else {
//        if (RApump == 0) {
//            //RApump = 1;
//        } else {
//            // RApump = 0;
//        };
//        RAtransmitStatus = 1;
//        //updateRemoteAppswitches();
//        RemoteAppButtonsDisableEnable();
//        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
//        RAcloseTimers();
//        RAwrite_to_CAN_CP_switches(AssetID, ID11pressPumpOnOff, 2)
//    };
//};

function RAdim1Light() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        if (RAdim1Status == 0) {
            // RAdim1Status = 1;
        } else {
            // RAdim1Status = 0;
        };
        RAtransmitStatus = 1;
        //updateRemoteAppswitches();
        RemoteAppButtonsDisableEnable();
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAwrite_to_CAN_CP_switches(AssetID, ID11pressDimmer1OnOff, 2)
    };
};

function RAdim2Light() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        if (RAdim2Status == 0) {
            // RAdim2Status = 1;
        } else {
            // RAdim2Status = 0;
        };
        RAtransmitStatus = 1;
        // updateRemoteAppswitches();
        RemoteAppButtonsDisableEnable();
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAwrite_to_CAN_CP_switches(AssetID, ID11pressDimmer2OnOff, 2);
    };
};

function RAawningLight() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        if (RAawnLight == 0) {
            // RAawnLight = 1;
        } else {
            // RAawnLight = 0;
        };
        RAtransmitStatus = 1;
        // updateRemoteAppswitches();
        RemoteAppButtonsDisableEnable();
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAwrite_to_CAN_CP_switches(AssetID, ID11pressAwningLightsOnOff, 2);
    };
};

function RAcabinLight() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        if (RAlights == 0) {
            // RAlights= 1;
        } else {
            // RAlights= 0;
        };
        RAtransmitStatus = 1;
        //updateRemoteAppswitches();
        RemoteAppButtonsDisableEnable();
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAwrite_to_CAN_CP_switches(AssetID, ID11pressCabinLightsOnOff, 2);
    };
};

function RAentryLightControl() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else if (RApower == 0) {
        // Do Nothing
    } else {
        if (RAentrylight == 0) {
            // RAentrylight= 1;
        } else {
            // RAentrylight= 0;
        };
        RAtransmitStatus = 1;
        //updateRemoteAppswitches();
        RemoteAppButtonsDisableEnable();
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAwrite_to_CAN_CP_switches(AssetID, ID11pressEntryLightOnOff, 2);
    };
};

function RAUpdateIDTables() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        if (RAentrylight == 0) {
            // RAentrylight= 1;
        } else {
            // RAentrylight= 0;
        };
        RAtransmitStatus = 1;
        //updateRemoteAppswitches();
        RemoteAppButtonsDisableEnable();
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAGet_CAN_Information(AssetID, status1_from_PSU); // Update all tables and load data.
    };
};

function RALoadSettings() {
    checkBLEStatus();
    AssetID = VDAssetID;
    if (RAtransmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        RAtransmitStatus = 1;
        updateRemoteAppswitches();
        RemoteAppButtonsDisableEnable();
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAwrite_to_CAN_CP_switches(AssetID, ID11pressSendBulkData, 6); // commence loading of Tables ids' 173,174,175 - the 6 RAconfirmation request is to ask it to then update from ID 173,174,175.
    };
};

function RAId174WriteSettings(MessageType) {
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAwrite_options1_from_PSU(AssetID, MessageType);
};

function RAId175WriteSettings(MessageType) {
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAwrite_options2_from_PSU(AssetID, MessageType);
};

function RAId173WriteSettings(MessageType) {
        RAshowdelaytimer("tracking", "Communicating with Vehicle...");
        RAcloseTimers();
        RAwrite_options3_from_PSU(AssetID, MessageType);
};

function GraphPageButton() {
    if ((vanstored == "no") || ((VDAssetID == null) || (VDAssetID == ""))) {
        navigator.notification.alert(
    'Please confirm your vehicle through the Accounts Page',  // message
    alertDismissed,         // callback
    'Swift Command',            // title
    'Done'                  // buttonName
);
        return;
    };
    $.mobile.changePage("#graph");
}

function RemoteAppLevels() {
    if ((vanstored == "no") || ((VDAssetID == null) || (VDAssetID == ""))) {
        navigator.notification.alert(
    'Please confirm your vehicle through the Accounts Page',  // message
    alertDismissed,         // callback
    'Swift Command',            // title
    'Done'                  // buttonName
);
        return;
    };
    $.mobile.changePage("#RemoteLevels");
}

function RemoteAppButton() {
    // This should auto fill in or log into the form, but for time being just goto the site.
         loginForm();
};

function MappingPage() {
    if ((vanstored == "no") || ((VDAssetID == null) || (VDAssetID == ""))) {
        navigator.notification.alert(
    'Please check your account details and ensure your vehicle is selected on the Accounts Page.',  // message
    alertDismissed,         // callback
    'Swift Command',            // title
    'Done'                  // buttonName
);
        return;
    };
    $.mobile.changePage("#mapping");
}

function DealerInfoButton() {
    if ((vanstored == "no") || ((VDAssetID == null) || (VDAssetID == ""))) {
        navigator.notification.alert(
    'Please confirm your vehicle through the Accounts Page',  // message
    alertDismissed,         // callback
    'Swift Command',            // title
    'Done'                  // buttonName
);
        return;
    };
    $.mobile.changePage("#dealerinfo");
}

function loginForm() {
    if (devicePlatform == "Android") {
        cordova.InAppBrowser.open("https://swiftcommand.azurewebsites.net/Account/Login", '_self', 'location=yes'); // Loads in web browser with Done Button which returns to mobile app
    }
    else if (devicePlatform == "iOS") {
        cordova.InAppBrowser.open("https://swiftcommand.azurewebsites.net/Account/Login", '_blank', 'enableViewportScale=yes,location=no'); // Loads in web browser with Done Button which returns to mobile app
    };
};