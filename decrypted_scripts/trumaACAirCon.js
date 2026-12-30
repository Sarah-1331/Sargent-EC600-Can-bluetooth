// 2018 Truma AirCon Page.

// On Pagecreate as we need elements created and in the DOM before we can manipulate them. Otherwise fails.trumaACAirconMode1").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_4_off.png"
$("#trumaACAirCon").on("pagecreate", function (event) {
    trumaACAirConButtonsDisableEnable(); // remove the tuma AC i added and put it back to just truma
    updateretrumaACAirConswitches();
});

function trumaACAirConButtonsDisableEnable() {
    if (power == 1) {       // Power is on do everthing as normal
        if (transmitStatus == 0) {
            if (dometicACMode == 0) {
                $("#trumaACAirconMode0").removeClass('ui-disabled');
                $("#trumaACAirconMode1").removeClass('ui-disabled');
                $("#trumaACAirconMode2").removeClass('ui-disabled');
                $("#trumaACAirconMode3").removeClass('ui-disabled');
                $("#trumaACAirconMode4").removeClass('ui-disabled');
                // $("#trumaACAirconMode5").removeClass('ui-disabled');
                // $("#trumaACAirconode6").removeClass('ui-disabled');
                $("#trumaACAirconFan0").addClass('ui-disabled');
                $("#trumaACAirconFan1").addClass('ui-disabled');
                $("#trumaACAirconFan2").addClass('ui-disabled');
                $("#trumaACAirconFan3").addClass('ui-disabled');
                $("#trumaACAirconFan4").addClass('ui-disabled');
                $("#trumaACAirconTemp").addClass('ui-disabled');
                $("#trumaACAirconLights0").removeClass('ui-disabled');
                $("#trumaACAirconLights1").removeClass('ui-disabled');
                $("#trumaACAirconLights2").removeClass('ui-disabled');
            }
            else {
                $("#trumaACAirconMode0").removeClass('ui-disabled');
                $("#trumaACAirconMode1").removeClass('ui-disabled');
                $("#trumaACAirconMode2").removeClass('ui-disabled');
                $("#trumaACAirconMode3").removeClass('ui-disabled');
                $("#trumaACAirconMode4").removeClass('ui-disabled');
                // $("#trumaACAirconMode5").removeClass('ui-disabled');
                // $("#trumaACAirconMode6").removeClass('ui-disabled');
                $("#trumaACAirconFan0").removeClass('ui-disabled');
                $("#trumaACAirconFan1").removeClass('ui-disabled');
                $("#trumaACAirconFan2").removeClass('ui-disabled');
                $("#trumaACAirconFan3").removeClass('ui-disabled');
                $("#trumaACAirconFan4").removeClass('ui-disabled');
                $("#trumaACAirconTemp").removeClass('ui-disabled');
                $("#trumaACAirconLights0").removeClass('ui-disabled');
                $("#trumaACAirconLights1").removeClass('ui-disabled');
                $("#trumaACAirconLights2").removeClass('ui-disabled');
            };
            if (dometicACMode == 1) { //if (dometicACMode == 1 || dometicACMode == 2 || dometicACMode == 5) {
                $("#trumaACAirconFan3").addClass('ui-disabled');
                $("#trumaACAirconFan4").addClass('ui-disabled');
            }
            if (dometicACMode == 2) {
                $("#trumaACAirconFan4").addClass('ui-disabled');
                //$("#trumaACAirconFan3").addClass('ui-disabled');
            }
            if (dometicACMode == 3) {
                $("#trumaACAirconFan1").addClass('ui-disabled');
                $("#trumaACAirconFan4").addClass('ui-disabled');
                $("#trumaACAirconFan3").addClass('ui-disabled');
            }
            else if (dometicACMode == 4) {
                //$("#trumaACAirconFan1").addClass('ui-disabled');
                //$("#trumaACAirconFan4").addClass('ui-disabled');
                //$("#trumaACAirconFan3").addClass('ui-disabled');
                $("#trumaACAirconFan3").addClass('ui-disabled');
            }
        }
        else if (transmitStatus > 0) {
            $("#trumaACAirconMode0").addClass('ui-disabled');
            $("#trumaACAirconMode1").addClass('ui-disabled');
            $("#trumaACAirconMode2").addClass('ui-disabled');
            $("#trumaACAirconMode3").addClass('ui-disabled');
            $("#trumaACAirconMode4").addClass('ui-disabled');
            // $("#trumaACAirconMode5").addClass('ui-disabled');
            // $("#trumaACAirconMode6").addClass('ui-disabled');
            $("#trumaACAirconFan0").addClass('ui-disabled');
            $("#trumaACAirconFan1").addClass('ui-disabled');
            $("#trumaACAirconFan2").addClass('ui-disabled');
            $("#trumaACAirconFan3").addClass('ui-disabled');
            $("#trumaACAirconFan4").addClass('ui-disabled');
            $("#trumaACAirconTemp").addClass('ui-disabled');
            $("#trumaACAirconLights0").addClass('ui-disabled');
            $("#trumaACAirconLights1").addClass('ui-disabled');
            $("#trumaACAirconLights2").addClass('ui-disabled');
        };
    }
    else if (power == 0) {      // Power is switched off disable all elements which will not function with out control panel.
        $("#trumaACAirconMode0").addClass('ui-disabled');
        $("#trumaACAirconMode1").addClass('ui-disabled');
        $("#trumaACAirconMode2").addClass('ui-disabled');
        $("#trumaACAirconMode3").addClass('ui-disabled');
        $("#trumaACAirconMode4").addClass('ui-disabled');
        // $("#trumaACAirconMode5").addClass('ui-disabled');
        // $("#trumaACAirconMode6").addClass('ui-disabled');
        $("#trumaACAirconFan0").addClass('ui-disabled');
        $("#trumaACAirconFan1").addClass('ui-disabled');
        $("#trumaACAirconFan2").addClass('ui-disabled');
        $("#trumaACAirconFan3").addClass('ui-disabled');
        $("#trumaACAirconFan4").addClass('ui-disabled');
        $("#trumaACAirconTemp").addClass('ui-disabled');
        $("#trumaACAirconLights0").addClass('ui-disabled');
        $("#trumaACAirconLights1").addClass('ui-disabled');
        $("#trumaACAirconLights2").addClass('ui-disabled');
    };
};

function updateretrumaACAirConswitches() {
    if (power == 0) {
        // Set all Mode graphics to off.
        $(".trumaACAirconMode0").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_0_off.png");
        $(".trumaACAirconMode1").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_4_off.png");
        $(".trumaACAirconMode2").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_3_off.png");
        $(".trumaACAirconMode3").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6_off.png");
        $(".trumaACAirconMode4").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_1_off.png"); // ive changed this to off - may need changing back
        //  $(".trumaACAirconMode4").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_5_off.png");
        //  $(".trumaACAirconMode5").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_5_off.png");
        //$(".trumaACAirconMode6").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6_off.png");
        $(".trumaACAirconFan0").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_0_off.png");
        $(".trumaACAirconFan1").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_1_off.png");
        $(".trumACAirconFan2").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_2_off.png");
        $(".trumaACAirconFan3").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_5_off.png");
        $(".trumaACAirconFan4").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_4_off.png");
        $(".trumaACAirconTemp").attr('src', "images/Aircon/Dometic/dometic_aircon_TargetTemp_off.png");
        $(".trumaACAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0_OFF.png");
        $(".trumACAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1_off.png");
        $(".trumaACAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2_OFF.png");
    } else {
        // Mode Updates
        if (dometicACMode == 0) {
            $(".trumaACAirconMode0").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_0.png");
            $(".trumaACAirconMode1").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_4_off.png");
            $(".trumaACAirconMode2").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_3_off.png");
            $(".trumaACAirconMode3").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6_off.png");
            $(".trumaACAirconMode4").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_1_off.png");
            // $(".trumaACAirconMode5").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_5_off.png");
            //$(".trumaACAirconMode6").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6_off.png");
            $(".trumaACAirconFan0").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_0_off.png");
            $(".trumaACAirconFan1").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_1_off.png");
            $(".trumaACAirconFan2").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_2_off.png");
            $(".trumACAirconFan3").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_5_off.png");
            $(".trumaACAirconFan4").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_4_off.png");
            $(".trumaACAirconTemp").attr('src', "images/Aircon/Dometic/dometic_aircon_TargetTemp_off.png");
            if (dometicACLighting == 0) {
                $(".trumaACAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0.png");
                $(".trumaACAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1_off.png");
                $(".trumaACAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2_OFF.png");
            }
            if (dometicACLighting == 1) {
                $(".trumaACAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0_OFF.png");
                $(".trumaACAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1.png");
                $(".trumaACAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2_OFF.png");
            }
            if (dometicACLighting == 2) {
                $(".trumaACAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0_OFF.png");
                $(".trumaACAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1_off.png");
                $(".trumaACAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2.png");
            }
        } else {
            $(".trumaACAirconMode0").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_0_off.png");
            $(".trumaACAirconMode1").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_4_off.png");
            $(".trumaACAirconMode2").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_3_off.png");
            $(".trumaACAirconMode3").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6_off.png");
            $(".trumaACAirconMode4").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_1_off.png");
            // $(".trumaACAirconMode5").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_5_off.png");
            // $(".trumaACAirconMode6").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6_off.png");
            $(".trumaACAirconFan0").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_0_off.png");
            $(".trumaACAirconFan1").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_1_off.png");
            $(".trumaACAirconFan2").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_2_off.png");
            $(".trumaACAirconFan3").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_5_off.png");
            $(".trumaACAirconFan4").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_4_off.png");
            $(".trumaACAirconTemp").attr('src', "images/Aircon/Dometic/dometic_aircon_TargetTemp_off.png");
            $(".trumaACAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0_OFF.png");
            $(".trumaACAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1_off.png");
            $(".trumaACAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2_OFF.png");
            if (dometicACLighting == 0) {
                $(".trumaACAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0.png");
                $(".trumaACAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1_off.png");
                $(".trumaACAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2_OFF.png");
            }
            if (dometicACLighting == 1) {
                $(".trumaACAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0_OFF.png");
                $(".trumaACAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1.png");
                $(".trumaACAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2_OFF.png");
            }
            if (dometicACLighting == 2) {
                $(".trumaACAirconLights0").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_0_OFF.png");
                $(".trumaACAirconLights1").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_1_off.png");
                $(".trumaACAirconLights2").attr('src', "images/Aircon/Dometic/dometic_aircon_lighting_2.png");
            }
            if (dometicACFanspeed == 0) {
                $(".trumaACAirconFan0").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_0.png");
            }
            if (dometicACFanspeed == 1) {
                $(".trumaACAirconFan1").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_1.png");
            }
            if (dometicACFanspeed == 2) {
                $(".trumaACAirconFan2").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_2.png");
            }
            if (dometicACFanspeed == 3) {
                $(".trumaACAirconFan3").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_5.png");
            }
            if (dometicACFanspeed == 4) {
                $(".trumaACAirconFan4").attr('src', "images/Aircon/Dometic/dometic_aircon_fanspeed_4.png");
            }
            for (i = 16; i < 31; i++) {
                if (dometicACTargetTemp == i) {
                    $(".trumaACAirconTemp").attr('src', "images/Aircon/Dometic/dometic_aircon_TargetTemp_" + i + ".png");
                }
            }
        };

        if (dometicACMode == 1) {
            $(".trumaACAirconMode1").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_4.png");
        }
        if (dometicACMode == 2) {
            $(".trumaACAirconMode2").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_3.png");
        }
        if (dometicACMode == 3) {
            $(".trumaACAirconMode3").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6.png");
        }
        if (dometicACMode == 4) {
            $(".trumaACAirconMode4").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_1.png");
            // $(".trumaACAirconMode4").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_4.png");
        }
        //if (dometicACMode == 5) {
        //   $(".trumaACAirconMode5").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_5.png");
        // }
        //if (dometicACMode == 6) {$(".trumaACAirconMode4").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_1.png");
        //    $(".trumaACAirconMode3").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6.png");
        //}
        //if (dometicACMode == 1) {
        //    $(".trumaACAirconMode1").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_1.png");
        //}
        //if (dometicACMode == 2) {
        //    $(".trumaACAirconMode2").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_2.png");
        //}
        //if (dometicACMode == 3) {
        //    $(".trumaACAirconMode3").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_3.png");
        //}
        //if (dometicACMode == 4) {
        //    $(".trumaACAirconMode4").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_4.png");
        //}
        ////if (dometicACMode == 5) {
        ////   $(".trumaACAirconMode5").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_5.png");
        //// }
        //if (dometicACMode == 6) {
        //    $(".trumaACAirconMode6").attr('src', "images/Aircon/Dometic/dometic_aircon_mode_6.png");
        //}
    };
};
function trumaACAirconModePowerButton() {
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
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function trumaACAirconModeAutoButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACMode == 4) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACMode = 4;
            dometicACFanspeed = 4;
        };
        transmitStatus = transmitID11SwitchPress;
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

//function trumaACAirconModeDryButton() {
//    if (transmitStatus > 0) {
//        // Do Nothing
//    } else {
//        if (dometicACMode == 2) {
//            // do nothing as we do not toggle
//            return;
//        } else {
//            dometicACMode = 2;
//            dometicACFanspeed = 4;
//        };
//        transmitStatus = transmitID11SwitchPress;
//        updateretrumaACAirConswitches();
//        trumaACAirConButtonsDisableEnable();
//        closeTimers();
//        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
//    };
//};

function trumaACAirconModeCoolButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACMode == 2) { // values were 3
            // do nothing as we do not toggle
            return;
        } else {
            dometicACMode = 2;
            if (dometicACFanspeed == 4) {
                dometicACFanspeed = 2;
            }
        };
        transmitStatus = transmitID11SwitchPress;
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function trumaACAirconModeFanButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACMode == 1) {
            // do nothing as we do not toggle
            return;
        } else {
            dometicACMode = 1;
            if (dometicACFanspeed == 4 || dometicACFanspeed == 3) {
                dometicACFanspeed = 2;
            }
        };

        transmitStatus = transmitID11SwitchPress;
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

//function trumaACAirconModeIfeelButton() {
//    if (transmitStatus > 0) {
//        // Do Nothing
//    } else {
//        if (dometicACMode == 5) {
//            // do nothing as we do not toggle
//            return;
//        } else {
//            dometicACMode = 5;
//            dometicACFanspeed = 4;
//        };
//        transmitStatus = transmitID11SwitchPress;
//        updateretrumaACAirConswitches();
//        trumaACAirConButtonsDisableEnable();
//        closeTimers();
//        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
//    };
//};

function trumaACAirconModeHeatButton() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACMode == 3) {  // values were 6
            // do nothing as we do not toggle
            return;
        } else {
            dometicACMode = 3;
            if (dometicACFanspeed == 3 || dometicACFanspeed == 4 || dometicACFanspeed == 1) {
                dometicACFanspeed = 2;
            }
        };
        transmitStatus = transmitID11SwitchPress;
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function trumaACAirconFan0Button() {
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
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function trumaACAirconFan1Button() {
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
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function trumaACAirconFan2Button() {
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
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function trumaACAirconFan3Button() {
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
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function trumaACAirconFan4Button() {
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
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function trumaACAirconLight0Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACLighting == 0) {
        } else {
            dometicACLighting = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function trumaACAirconLight1Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACLighting == 1) {
        } else {
            dometicACLighting = 1;
        };
        transmitStatus = transmitID11SwitchPress;
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function trumaACAirconLight2Button() {
    if (transmitStatus > 0) {
        // Do Nothing
    } else {
        if (dometicACLighting == 2) {
        } else {
            dometicACLighting = 2;
        };
        transmitStatus = transmitID11SwitchPress;
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function trumaACAirconTempPopUp() {
    if (transmitStatus > 0) {
        // do nothing ??
    } else {
        $("#targetTemp_trumaACAirCon").val(dometicACTargetTemp);
        $("#targetTemp_trumaACAirCon").selectmenu("refresh", true);
        //$("#RAtemp_range_boostAlde").addClass('ui-disabled');
        $("#trumaACAirConTargetTempPopup").popup("open");
    }
};

function trumaACAirconTempButton() { // Temp Button Requires drop down with selection for temp required. Requires Writing.
    var test = $("#targetTemp_trumaACAirCon").val();
    var userSetting = parseInt(test);
    if (dometicACTargetTemp == userSetting) {
        // do nothing as we do not toggle
    } else {
        dometicACTargetTemp = userSetting;
        transmitStatus = transmitID11SwitchPress;
        updateretrumaACAirConswitches();
        trumaACAirConButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_dometic_aircon_from_PSU(0) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
    $("#trumaACAirConTargetTempPopup").popup("close");
};