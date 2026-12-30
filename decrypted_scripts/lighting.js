// Controls and functions for Lighting Page

// On Pagecreate as we need elements created and in the DOM before we can manipulate them. Otherwise fails.

$("#lighting" ).on( "pagecreate", function( event ) { 
    create_dimmer_sliders();
    lightingButtonsDisableEnable();
    updatelightingswitches();
    refreshdimmersliders();
});

function lightingButtonsDisableEnable() {
    if (power == 1) {       // Power is on do everthing as normal
        if (transmitStatus == 0) {
            $("#dim1lightswitch").removeClass('ui-disabled');
            $("#dim2lightswitch").removeClass('ui-disabled');
            $("#awninglightswitch").removeClass('ui-disabled');
            $("#cabinlightswitch").removeClass('ui-disabled');
            $("#entrylightswitch").removeClass('ui-disabled');
            dimmer1Slider.update({
                disable: false,
            });
            dimmer2Slider.update({
                disable: false,
            });
        }
        else if (transmitStatus > 0) {
            $("#dim1lightswitch").addClass('ui-disabled');
            $("#dim2lightswitch").addClass('ui-disabled');
            $("#awninglightswitch").addClass('ui-disabled');
            $("#cabinlightswitch").addClass('ui-disabled');
            $("#entrylightswitch").addClass('ui-disabled');
            dimmer1Slider.update({
                disable: true,
            });
            dimmer2Slider.update({
                disable: true,
            });
        };
    }
    else if (power == 0) {      // Power is switched off disable all elements which will not function with out control panel.
        $("#dim1lightswitch").addClass('ui-disabled');
        $("#dim2lightswitch").addClass('ui-disabled');
        $("#awninglightswitch").addClass('ui-disabled');
        $("#cabinlightswitch").addClass('ui-disabled');
        $("#entrylightswitch").addClass('ui-disabled');
        dimmer1Slider.update({
            disable: true,
        });
        dimmer2Slider.update({
            disable: true,
        });
    };
};

function updatelightingswitches() {
    if (dim1Status == 0) {
        $(".dim1lightswitch").attr('src', "images/lighting/light_switch_off_dimmer.png");
    } else {
        $(".dim1lightswitch").attr('src', "images/lighting/light_switch_on_dimmer.png");
    };
    if (dim2Status == 0) {
        $(".dim2lightswitch").attr('src', "images/lighting/light_switch_off_dimmer.png");
    } else {
        $(".dim2lightswitch").attr('src', "images/lighting/light_switch_on_dimmer.png");
    };
    if (awnLight == 0) {
        $(".awninglightswitch").attr('src', "images/lighting/light_switch_off_awning.png");
    } else {
        $(".awninglightswitch").attr('src', "images/lighting/light_switch_on_awning.png");
    };
    if (lights == 0) {
        $(".cabinlightswitch").attr('src', "images/lighting/light_switch_off_cabin.png");
    } else {
        $(".cabinlightswitch").attr('src', "images/lighting/light_switch_on_cabin.png");
    };
    if (entrylight == 0) {
        $(".entrylightswitch").attr('src', "images/lighting/light_switch_off_entry.png");
    } else {
        $(".entrylightswitch").attr('src', "images/lighting/light_switch_on_entry.png");
    };
};

function dim1Light() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        if (dim1Status == 0) {
            dim1Status = 1;
        } else {
            dim1Status = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updatelightingswitches();
        lightingButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressDimmer1OnOff, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dim2Light() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        if (dim2Status == 0) {
            dim2Status = 1;
        } else {
            dim2Status = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updatelightingswitches();
        lightingButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressDimmer2OnOff, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function awningLight() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        if (awnLight == 0) {
            awnLight = 1;
        } else {
            awnLight = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updatelightingswitches();
        lightingButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressAwningLightsOnOff, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function cabinLight() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        if (lights == 0) {
            lights = 1;
        } else {
            lights = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updatelightingswitches();
        lightingButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressCabinLightsOnOff, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function entryLightControl() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        if (entrylight == 0) {
            entrylight = 1;
        } else {
            entrylight = 0;
        };
        transmitStatus = transmitID11SwitchPress;
        updatelightingswitches();
        lightingButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressEntryLightOnOff, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dim1Slider() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        dim1Level = $("#dimmer1Level").val();
        transmitStatus = transmitID11SwitchPress;
        updatelightingswitches();
        lightingButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSpare, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function dim2Slider() {
    if (transmitStatus > 0) {
        // do nothing ?? as no values have been changed
    } else {
        dim2Level = $("#dimmer2Level").val();
        transmitStatus = transmitID11SwitchPress;
        updatelightingswitches();
        lightingButtonsDisableEnable();
        closeTimers();
        commandRequestTimer = window.setTimeout(function () { write_to_CAN_CP_switches(ID11pressSpare, 1) }, sleeptime);   // DEBUG to test so we can remove sleep timer.
    };
};

function refreshdimmersliders() {

    dimmer1Slider.update({
        from: dim1Level,
    });
    dimmer2Slider.update({
        from: dim2Level,
    });
    };