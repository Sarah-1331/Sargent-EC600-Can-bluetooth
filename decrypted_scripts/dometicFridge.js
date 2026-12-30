// 2018 Refrigeration Page.

// On Pagecreate as we need elements created and in the DOM before we can manipulate them. Otherwise fails.
$("#dometicFridge").on("pagecreate", function (event) {
    refrigerationButtonsDisableEnable();
    updaterefrigerationswitches();
    $("#dometicFridgeFrameHeater").hide();
});

function refrigerationButtonsDisableEnable() {
    // New controls to put in place for Model/Year and software Versions.
    // if PT1
    // if PSU
    // if Model/Year
    
    if (vehicleTypeId53 == 1) { // Frame Heater only appears for MotorHomes
        $("#dometicFridgeFrameHeater").show();
    } else {
        $("#dometicFridgeFrameHeater").hide();
    };
    if (power == 1) {       // Power is on do everthing as normal
        if (transmitStatus == 0) {
            $("#dometicFridgeMode0").removeClass('ui-disabled');
            $("#dometicFridgeMode1").removeClass('ui-disabled');
            $("#dometicFridgeMode2").removeClass('ui-disabled');
            $("#dometicFridgeMode3").removeClass('ui-disabled');
            $("#dometicFridgeMode4").removeClass('ui-disabled');
            if (fridgeMode == 0) { // Fridge is switched off so we do not allow settings to be changed or Frame Heater.
                $("#dometicFridgeSetting1").addClass('ui-disabled');
                $("#dometicFridgeSetting2").addClass('ui-disabled');
                $("#dometicFridgeSetting3").addClass('ui-disabled');
                $("#dometicFridgeSetting4").addClass('ui-disabled');
                $("#dometicFridgeSetting5").addClass('ui-disabled');
                $("#dometicFridgeFrameHeater").addClass('ui-disabled');
            } else { // Fridge is on we can change settings and Frame Heater.
                $("#dometicFridgeFrameHeater").removeClass('ui-disabled');
                $("#dometicFridgeSetting1").removeClass('ui-disabled');
                $("#dometicFridgeSetting2").removeClass('ui-disabled');
                $("#dometicFridgeSetting3").removeClass('ui-disabled');
                $("#dometicFridgeSetting4").removeClass('ui-disabled');
                $("#dometicFridgeSetting5").removeClass('ui-disabled');
            };

        }
        else if (transmitStatus > 0) {
            $("#dometicFridgeMode0").addClass('ui-disabled');
            $("#dometicFridgeMode1").addClass('ui-disabled');
            $("#dometicFridgeMode2").addClass('ui-disabled');
            $("#dometicFridgeMode3").addClass('ui-disabled');
            $("#dometicFridgeMode4").addClass('ui-disabled');
            $("#dometicFridgeFrameHeater").addClass('ui-disabled');
            $("#dometicFridgeSetting1").addClass('ui-disabled');
            $("#dometicFridgeSetting2").addClass('ui-disabled');
            $("#dometicFridgeSetting3").addClass('ui-disabled');
            $("#dometicFridgeSetting4").addClass('ui-disabled');
            $("#dometicFridgeSetting5").addClass('ui-disabled');
        };
    }
    else if (power == 0) {      // Power is switched off disable all elements which will not function with out control panel.
        $("#dometicFridgeMode0").addClass('ui-disabled');
        $("#dometicFridgeMode1").addClass('ui-disabled');
        $("#dometicFridgeMode2").addClass('ui-disabled');
        $("#dometicFridgeMode3").addClass('ui-disabled');
        $("#dometicFridgeMode4").addClass('ui-disabled');
        $("#dometicFridgeFrameHeater").addClass('ui-disabled');
        $("#dometicFridgeSetting1").addClass('ui-disabled');
        $("#dometicFridgeSetting2").addClass('ui-disabled');
        $("#dometicFridgeSetting3").addClass('ui-disabled');
        $("#dometicFridgeSetting4").addClass('ui-disabled');
        $("#dometicFridgeSetting5").addClass('ui-disabled');
    };
};

function updaterefrigerationswitches() {
    if (power == 0) {
        // Set all Mode graphics to off.
        $(".dometicFridgeMode0").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_0_off.png");
        $(".dometicFridgeMode1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_1_off.png");
        $(".dometicFridgeMode2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_2_off.png");
        $(".dometicFridgeMode3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_3_off.png");
        $(".dometicFridgeMode4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_4_off.png");
        // set all Settings graphics to off.
        $(".dometicFridgeSetting1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_1_off.png");
        $(".dometicFridgeSetting2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_2_off.png");
        $(".dometicFridgeSetting3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_3_off.png");
        $(".dometicFridgeSetting4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_4_off.png");
        $(".dometicFridgeSetting5").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_5_off.png");
        // set FrameHeater graphics to off.
        $(".dometicFridgeFrameHeater").attr('src', "images/Refrigeration/Dometic/dometic_fridge_frame_heater_off.png");
        // set Status Graphics to off.
        $(".dometicFridgeStatus0").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_0_off.png");
        $(".dometicFridgeStatus1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_1_off.png");
        $(".dometicFridgeStatus2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_2_off.png");
        $(".dometicFridgeStatus3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_3_off.png");
        $(".dometicFridgeStatus4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_4_off.png");
        $(".dometicFridgeStatus5").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_5_off.png");
        $(".dometicFridgeStatus6").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_6_off.png");
    } else {
        // Mode Updates
        if (fridgeMode == 0) {
            // Fridge Mode is off we set all fridgeSettings, Frame Heater & Temp to read off to stop buttons being lit.
            $(".dometicFridgeMode0").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_0.png");
            $(".dometicFridgeSetting1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_1_off.png");
            $(".dometicFridgeSetting2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_2_off.png");
            $(".dometicFridgeSetting3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_3_off.png");
            $(".dometicFridgeSetting4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_4_off.png");
            $(".dometicFridgeSetting5").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_5_off.png");
            $(".dometicFridgeFrameHeater").attr('src', "images/Refrigeration/Dometic/dometic_fridge_frame_heater_off.png");
            $(".dometicFridgeStatus0").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_0_off.png");
            $(".dometicFridgeStatus1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_1_off.png");
            $(".dometicFridgeStatus2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_2_off.png");
            $(".dometicFridgeStatus3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_3_off.png");
            $(".dometicFridgeStatus4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_4_off.png");
            $(".dometicFridgeStatus5").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_5_off.png");
            $(".dometicFridgeStatus6").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_6_off.png");
        } else { // Fridge is on.
            $(".dometicFridgeMode0").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_0_off.png");
            // We  update Status,Frame Heater & Temp only when we know if Fridge is not in Mode 0.

            // Frame Hearer is Motor Home only ??? Confirm, if so will require look up to confirm if Motorhome or Caravan etc to display/Hide the button.
            if (fridgeFHeater == 0) {
                $(".dometicFridgeFrameHeater").attr('src', "images/Refrigeration/Dometic/dometic_fridge_frame_heater_off.png");
            } else {
                $(".dometicFridgeFrameHeater").attr('src', "images/Refrigeration/Dometic/dometic_fridge_frame_heater_on.png");
            }

            // Setting Updates
            if (fridgeSetting == 0) {
                $(".dometicFridgeSetting1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_1.png");
                $(".dometicFridgeSetting2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_2_off.png");
                $(".dometicFridgeSetting3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_3_off.png");
                $(".dometicFridgeSetting4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_4_off.png");
                $(".dometicFridgeSetting5").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_5_off.png");
            }
            if (fridgeSetting == 1) {
                $(".dometicFridgeSetting1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_1.png");
                $(".dometicFridgeSetting2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_2.png");
                $(".dometicFridgeSetting3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_3_off.png");
                $(".dometicFridgeSetting4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_4_off.png");
                $(".dometicFridgeSetting5").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_5_off.png");
            }
            if (fridgeSetting == 2) {
                $(".dometicFridgeSetting1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_1.png");
                $(".dometicFridgeSetting2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_2.png");
                $(".dometicFridgeSetting3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_3.png");
                $(".dometicFridgeSetting4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_4_off.png");
                $(".dometicFridgeSetting5").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_5_off.png");
            }
            if (fridgeSetting == 3) {
                $(".dometicFridgeSetting1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_1.png");
                $(".dometicFridgeSetting2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_2.png");
                $(".dometicFridgeSetting3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_3.png");
                $(".dometicFridgeSetting4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_4.png");
                $(".dometicFridgeSetting5").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_5_off.png");
            }
            if (fridgeSetting == 4) {
                $(".dometicFridgeSetting1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_1.png");
                $(".dometicFridgeSetting2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_2.png");
                $(".dometicFridgeSetting3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_3.png");
                $(".dometicFridgeSetting4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_4.png");
                $(".dometicFridgeSetting5").attr('src', "images/Refrigeration/Dometic/dometic_fridge_setting_5.png");
            }
            // Status Updates
            if (fridgeTemp == 0) {
                $(".dometicFridgeStatus0").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_0.png");
            } else {
                $(".dometicFridgeStatus0").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_0_off.png");
            }
            if (fridgeTemp == 1) {
                $(".dometicFridgeStatus1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_1.png");
            } else {
                $(".dometicFridgeStatus1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_1_off.png");
            }
            if (fridgeTemp == 2) {
                $(".dometicFridgeStatus2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_2.png");
            } else {
                $(".dometicFridgeStatus2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_2_off.png");
            }
            if (fridgeTemp == 3) {
                $(".dometicFridgeStatus3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_3.png");
            } else {
                $(".dometicFridgeStatus3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_3_off.png");
            }
            if (fridgeTemp == 4) {
                $(".dometicFridgeStatus4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_4.png");
            } else {
                $(".dometicFridgeStatus4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_4_off.png");
            }
            if (fridgeTemp == 5) {
                $(".dometicFridgeStatus5").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_5.png");
            } else {
                $(".dometicFridgeStatus5").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_5_off.png");
            }
            if (fridgeTemp == 6) {
                $(".dometicFridgeStatus6").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_6.png");
            } else {
                $(".dometicFridgeStatus6").attr('src', "images/Refrigeration/Dometic/dometic_fridge_status_6_off.png");
            }
        };
        if (fridgeMode == 1) {
            $(".dometicFridgeMode1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_1.png");
        } else {
            $(".dometicFridgeMode1").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_1_off.png");
        }
        if (fridgeMode == 2) {
            $(".dometicFridgeMode2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_2.png");
        } else {
            $(".dometicFridgeMode2").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_2_off.png");
        }
        if (fridgeMode == 3) {
            $(".dometicFridgeMode3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_3.png");
        } else {
            $(".dometicFridgeMode3").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_3_off.png");
        }
        if (fridgeMode == 4) {
            $(".dometicFridgeMode4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_4.png");
        } else {
            $(".dometicFridgeMode4").attr('src', "images/Refrigeration/Dometic/dometic_fridge_mode_4_off.png");
        }
    };
};

function dometicFridgeModeOffButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (fridgeMode == 0) {
            // do nothing as we do not toggle
            return;
        } else {
            fridgeMode = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updaterefrigerationswitches();
        refrigerationButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_options4_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicFridgeModeAutoButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (fridgeMode == 1) {
            // do nothing as we do not toggle
            return;
        } else {
            fridgeMode = 1;
        };
        transmitStatus = transmitID11SwitchPress;
        updaterefrigerationswitches();
        refrigerationButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_options4_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicFridgeModeGasButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (fridgeMode == 2) {
            // do nothing as we do not toggle
            return;
        } else {
            fridgeMode = 2;
        };
        transmitStatus = transmitID11SwitchPress;
        updaterefrigerationswitches();
        refrigerationButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_options4_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicFridgeMode12VButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (fridgeMode == 3) {
            // do nothing as we do not toggle
            return;
        } else {
            fridgeMode = 3;
        };
        transmitStatus = transmitID11SwitchPress;
        updaterefrigerationswitches();
        refrigerationButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_options4_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicFridgeMode230VButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (fridgeMode == 4) {
            // do nothing as we do not toggle
            return;
        } else {
            fridgeMode = 4;
        };
        transmitStatus = transmitID11SwitchPress;
        updaterefrigerationswitches();
        refrigerationButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_options4_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicFridgeSetting1Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (fridgeSetting == 0) {
            // do nothing as we do not toggle
            return;
        } else {
            fridgeSetting = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updaterefrigerationswitches();
        refrigerationButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_options4_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicFridgeSetting2Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (fridgeSetting == 1) {
            // do nothing as we do not toggle
            return;
        } else {
            fridgeSetting = 1;
        };
        transmitStatus = transmitID11SwitchPress;
        updaterefrigerationswitches();
        refrigerationButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_options4_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicFridgeSetting3Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (fridgeSetting == 2) {
            // do nothing as we do not toggle
            return;
        } else {
            fridgeSetting = 2;
        };
        transmitStatus = transmitID11SwitchPress;
        updaterefrigerationswitches();
        refrigerationButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_options4_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicFridgeSetting4Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (fridgeSetting == 3) {
            // do nothing as we do not toggle
            return;
        } else {
            fridgeSetting = 3;
        };
        transmitStatus = transmitID11SwitchPress;
        updaterefrigerationswitches();
        refrigerationButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_options4_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicFridgeSetting5Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (fridgeSetting == 4) {
            // do nothing as we do not toggle
            return;
        } else {
            fridgeSetting = 4;
        };
        transmitStatus = transmitID11SwitchPress;
        updaterefrigerationswitches();
        refrigerationButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_options4_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicFridgeFrameHeaterButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (fridgeFHeater == 0) {
            fridgeFHeater = 1;
        } else {
            fridgeFHeater = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updaterefrigerationswitches();
        refrigerationButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_options4_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};