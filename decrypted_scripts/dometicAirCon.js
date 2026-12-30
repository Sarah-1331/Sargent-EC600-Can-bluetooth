// 2018 Dometic AirCon Page.

// On Pagecreate as we need elements created and in the DOM before we can manipulate them. Otherwise fails.
$("#dometicAirCon").on("pagecreate", function (event) {
    dometicAirConButtonsDisableEnable();
    updateredometicAirConswitches();
});

function dometicAirConButtonsDisableEnable() {
    if (power == 1) {       // Power is on do everthing as normal
        if (transmitStatus == 0) {
            if (dometicACMode == 0) {
                $("#dometicAirconMode0").removeClass('ui-disabled');
                $("#dometicAirconMode1").removeClass('ui-disabled');
                $("#dometicAirconMode2").removeClass('ui-disabled');
                $("#dometicAirconMode3").removeClass('ui-disabled');
                $("#dometicAirconMode4").removeClass('ui-disabled');
                $("#dometicAirconMode5").removeClass('ui-disabled');
                $("#dometicAirconMode6").removeClass('ui-disabled');
                $("#dometicAirconFan0").addClass('ui-disabled');
                $("#dometicAirconFan1").addClass('ui-disabled');
                $("#dometicAirconFan2").addClass('ui-disabled');
                $("#dometicAirconFan3").addClass('ui-disabled');
                $("#dometicAirconFan4").addClass('ui-disabled');
                $("#dometicAirconTemp").addClass('ui-disabled');
                $("#dometicAirconLights0").removeClass('ui-disabled');
                $("#dometicAirconLights1").removeClass('ui-disabled');
                $("#dometicAirconLights2").removeClass('ui-disabled');
            }
            else {
                $("#dometicAirconMode0").removeClass('ui-disabled');
                $("#dometicAirconMode1").removeClass('ui-disabled');
                $("#dometicAirconMode2").removeClass('ui-disabled');
                $("#dometicAirconMode3").removeClass('ui-disabled');
                $("#dometicAirconMode4").removeClass('ui-disabled');
                $("#dometicAirconMode5").removeClass('ui-disabled');
                $("#dometicAirconMode6").removeClass('ui-disabled');
                $("#dometicAirconFan0").removeClass('ui-disabled');
                $("#dometicAirconFan1").removeClass('ui-disabled');
                $("#dometicAirconFan2").removeClass('ui-disabled');
                $("#dometicAirconFan3").removeClass('ui-disabled');
                $("#dometicAirconFan4").removeClass('ui-disabled');
                $("#dometicAirconTemp").removeClass('ui-disabled');
                $("#dometicAirconLights0").removeClass('ui-disabled');
                $("#dometicAirconLights1").removeClass('ui-disabled');
                $("#dometicAirconLights2").removeClass('ui-disabled');
            };
            if (dometicACMode == 1 || dometicACMode == 2 || dometicACMode == 5 ) {
                $("#dometicAirconFan0").addClass('ui-disabled');
                $("#dometicAirconFan1").addClass('ui-disabled');
                $("#dometicAirconFan2").addClass('ui-disabled');
                $("#dometicAirconFan3").addClass('ui-disabled');
            }
            else if (dometicACMode == 4 ) {
                $("#dometicAirconFan4").addClass('ui-disabled');
            }            
        }
        else if (transmitStatus > 0) {
            $("#dometicAirconMode0").addClass('ui-disabled');
            $("#dometicAirconMode1").addClass('ui-disabled');
            $("#dometicAirconMode2").addClass('ui-disabled');
            $("#dometicAirconMode3").addClass('ui-disabled');
            $("#dometicAirconMode4").addClass('ui-disabled');
            $("#dometicAirconMode5").addClass('ui-disabled');
            $("#dometicAirconMode6").addClass('ui-disabled');
            $("#dometicAirconFan0").addClass('ui-disabled');
            $("#dometicAirconFan1").addClass('ui-disabled');
            $("#dometicAirconFan2").addClass('ui-disabled');
            $("#dometicAirconFan3").addClass('ui-disabled');
            $("#dometicAirconFan4").addClass('ui-disabled');
            $("#dometicAirconTemp").addClass('ui-disabled');
            $("#dometicAirconLights0").addClass('ui-disabled');
            $("#dometicAirconLights1").addClass('ui-disabled');
            $("#dometicAirconLights2").addClass('ui-disabled');
        };
    }
    else if (power == 0) {      // Power is switched off disable all elements which will not function with out control panel.
        $("#dometicAirconMode0").addClass('ui-disabled');
        $("#dometicAirconMode1").addClass('ui-disabled');
        $("#dometicAirconMode2").addClass('ui-disabled');
        $("#dometicAirconMode3").addClass('ui-disabled');
        $("#dometicAirconMode4").addClass('ui-disabled');
        $("#dometicAirconMode5").addClass('ui-disabled');
        $("#dometicAirconMode6").addClass('ui-disabled');
        $("#dometicAirconFan0").addClass('ui-disabled');
        $("#dometicAirconFan1").addClass('ui-disabled');
        $("#dometicAirconFan2").addClass('ui-disabled');
        $("#dometicAirconFan3").addClass('ui-disabled');
        $("#dometicAirconFan4").addClass('ui-disabled');
        $("#dometicAirconTemp").addClass('ui-disabled');
        $("#dometicAirconLights0").addClass('ui-disabled');
        $("#dometicAirconLights1").addClass('ui-disabled');
        $("#dometicAirconLights2").addClass('ui-disabled');
    };
};

function updateredometicAirConswitches() {
    if (power == 0) {
        // Set all Mode graphics to off.
        $(".dometicAirconMode0").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_0_off.png");
        $(".dometicAirconMode1").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_1_off.png");
        $(".dometicAirconMode2").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_2_off.png");
        $(".dometicAirconMode3").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_3_off.png");
        $(".dometicAirconMode4").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_4_off.png");
        $(".dometicAirconMode5").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_5_off.png");
        $(".dometicAirconMode6").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6_off.png");
        $(".dometicAirconFan0").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_0_off.png");
        $(".dometicAirconFan1").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_1_off.png");
        $(".dometicAirconFan2").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_2_off.png");
        $(".dometicAirconFan3").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_3_off.png");
        $(".dometicAirconFan4").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_4_off.png");
        $(".dometicAirconTemp").attr('src', "images/Aircon/Dometic/dometic_aircon_TargetTemp_off.png");
        $(".dometicAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0_OFF.png");
        $(".dometicAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1_off.png");
        $(".dometicAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2_OFF.png");
    } else {
        // Mode Updates
        if (dometicACMode == 0) {
            $(".dometicAirconMode0").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_0.png");
            $(".dometicAirconMode1").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_1_off.png");
            $(".dometicAirconMode2").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_2_off.png");
            $(".dometicAirconMode3").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_3_off.png");
            $(".dometicAirconMode4").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_4_off.png");
            $(".dometicAirconMode5").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_5_off.png");
            $(".dometicAirconMode6").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6_off.png");
            $(".dometicAirconFan0").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_0_off.png");
            $(".dometicAirconFan1").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_1_off.png");
            $(".dometicAirconFan2").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_2_off.png");
            $(".dometicAirconFan3").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_3_off.png");
            $(".dometicAirconFan4").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_4_off.png");
            $(".dometicAirconTemp").attr('src', "images/Aircon/Dometic/dometic_aircon_TargetTemp_off.png");
            if (dometicACLighting == 0) {
                $(".dometicAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0.png");
                $(".dometicAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1_off.png");
                $(".dometicAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2_OFF.png");
            }
            if (dometicACLighting == 1) {
                $(".dometicAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0_OFF.png");
                $(".dometicAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1.png");
                $(".dometicAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2_OFF.png");
            }
            if (dometicACLighting == 2) {
                $(".dometicAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0_OFF.png");
                $(".dometicAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1_off.png");
                $(".dometicAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2.png");
            }
        } else {
            $(".dometicAirconMode0").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_0_off.png");
            $(".dometicAirconMode1").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_1_off.png");
            $(".dometicAirconMode2").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_2_off.png");
            $(".dometicAirconMode3").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_3_off.png");
            $(".dometicAirconMode4").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_4_off.png");
            $(".dometicAirconMode5").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_5_off.png");
            $(".dometicAirconMode6").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6_off.png");
            $(".dometicAirconFan0").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_0_off.png");
            $(".dometicAirconFan1").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_1_off.png");
            $(".dometicAirconFan2").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_2_off.png");
            $(".dometicAirconFan3").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_3_off.png");
            $(".dometicAirconFan4").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_4_off.png");
            $(".dometicAirconTemp").attr('src', "images/Aircon/Dometic/dometic_aircon_TargetTemp_off.png");
            $(".dometicAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0_OFF.png");
            $(".dometicAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1_off.png");
            $(".dometicAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2_OFF.png");
            if (dometicACLighting == 0) {
                $(".dometicAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0.png");
                $(".dometicAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1_off.png");
                $(".dometicAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2_OFF.png");
            }
            if (dometicACLighting == 1) {
                $(".dometicAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0_OFF.png");
                $(".dometicAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1.png");
                $(".dometicAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2_OFF.png");
            }
            if (dometicACLighting == 2) {
                $(".dometicAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0_OFF.png");
                $(".dometicAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1_off.png");
                $(".dometicAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2.png");
            }
            if (dometicACFanspeed == 0) {
                $(".dometicAirconFan0").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_0.png");
            }
            if (dometicACFanspeed == 1) {
                $(".dometicAirconFan1").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_1.png");
            }
            if (dometicACFanspeed == 2) {
                $(".dometicAirconFan2").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_2.png");
            }
            if (dometicACFanspeed == 3) {
                $(".dometicAirconFan3").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_3.png");
            }
            if (dometicACFanspeed == 4) {
                $(".dometicAirconFan4").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_4.png");
            }
            for (i = 16; i < 31; i++) {
                if (dometicACTargetTemp == i ) {
                    $(".dometicAirconTemp").attr('src', "images/Aircon/Dometic/dometic_aircon_TargetTemp_" + i + ".png");
                }
            }
        };
        if (dometicACMode == 1) {
            $(".dometicAirconMode1").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_1.png");
        }
        if (dometicACMode == 2) {
            $(".dometicAirconMode2").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_2.png");
        }
        if (dometicACMode == 3) {
            $(".dometicAirconMode3").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_3.png");
        }
        if (dometicACMode == 4) {
            $(".dometicAirconMode4").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_4.png");
        }
        if (dometicACMode == 5) {
            $(".dometicAirconMode5").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_5.png");
        }
        if (dometicACMode == 6) {
            $(".dometicAirconMode6").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6.png");
        }
    };
};
function dometicAirconModePowerButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACMode == 0) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACMode = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconModeAutoButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACMode == 1) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACMode = 1;
            dometicACFanspeed = 4;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconModeDryButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACMode == 2) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACMode = 2;
            dometicACFanspeed = 4;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconModeCoolButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACMode == 3) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACMode = 3;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconModeFanButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACMode == 4) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACMode = 4;
            if (dometicACFanspeed == 4) {
                dometicACFanspeed = 3;
            }
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconModeIfeelButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACMode == 5) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACMode = 5;
            dometicACFanspeed = 4;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconModeHeatButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACMode == 6) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACMode = 6;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconFan0Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACFanspeed == 0) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACFanspeed = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconFan1Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACFanspeed == 1) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACFanspeed = 1;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconFan2Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACFanspeed == 2) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACFanspeed = 2;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconFan3Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACFanspeed == 3) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACFanspeed = 3;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconFan4Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACFanspeed == 4) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACFanspeed = 4;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconLight0Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACLighting == 0) {
        } else {
            dometicACLighting = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconLight1Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACLighting == 1) {
        } else {
            dometicACLighting = 1;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconLight2Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACLighting == 2) {
        } else {
            dometicACLighting = 2;
        };
        transmitStatus = transmitID11SwitchPress;
        updateredometicAirConswitches();
        dometicAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dometicAirconTempPopUp() {
    if (transmitStatus > 0) {
        // do nothing ??
    } else {
        $("#targetTemp_dometicAirCon").val(dometicACTargetTemp);
        $("#targetTemp_dometicAirCon").selectmenu("refresh", true);
        //$("#RAtemp_range_boostAlde").addClass('ui-disabled');
        $("#dometicAirConTargetTempPopup").popup("open");
    }
};

function dometicAirconTempButton() { // Temp Button Requires drop down with selection for temp required. Requires Writing.
        var test = $("#targetTemp_dometicAirCon").val();
        var userSetting = parseInt(test);
        if (dometicACTargetTemp == userSetting) {
            // do nothing as we do not toggle
        } else {
            dometicACTargetTemp = userSetting;
            transmitStatus = transmitID11SwitchPress;
            updateredometicAirConswitches();
            dometicAirConButtonsDisableEnable();
            closeTimers();
            commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
        };        
        $("#dometicAirConTargetTempPopup").popup("close");
};