//Remote Levels Page Controls

$("#RemoteLevels").on("pagecreate", function (event) {
    RAcreate_water_sliders();
    RAload_internal_external_temp();
    RArefreshwatersliders();
    RAcreate_power_sliders();
    RArefreshpowersliders();
    });

function LoadAllLevels() {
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
        RAshowdelaytimer("RemoteLevels", "Communicating with Vehicle...");
        RAcloseTimers();

            RAwrite_to_CAN_CP_switches(AssetID, ID11pressSendBulkData, 8);  
    };
}

function RAupdatepowerswitches() {
       if (RAsolOn == 0) {
        $("#RAsolar_status").html("Solar charging is not active");
    } else {
        if (RAsolState == 0) {
            $("#RAsolar_status").html("Solar is charging Leisure Battery");
        } else {
            $("#RAsolar_status").html("Solar is charging Vehicle Battery");
        };
    };
    if (RAmains == 0) {
        $("#RAmains_status").html("Mains supply not connected.");
    } else {
        if (battSel == 0) {
            $("#RAmains_status").html("Mains is charging Leisure Battery");
        } else {
            $("#RAmains_status").html("Mains is charging Vehicle Battery");
        };
    };
};

// Populate and load internal/external temperatures and humidity and update DOM elements with values.


function RAload_internal_external_temp() {
    var RAinternal_humidity = RAhumidity;
    var RAinternal_temp = RAIntTemperature;
    var RAexternal_temp = RAExtTemperature;

    document.getElementById("RAint_temp").innerHTML = RAinternal_temp;
    document.getElementById("RAint_humidity").innerHTML = RAinternal_humidity;
    document.getElementById("RAext_temp").innerHTML = RAexternal_temp;

    if (RAinternal_temp <= 15) {
        $('#RAint_temp_block').css('background-color', '#00ffff');
    }
    else
        if (RAinternal_temp > 15 && RAinternal_temp <= 21) {
            $('#RAint_temp_block').css('background-color', 'orange');
        }
        else {
            $('#RAint_temp_block').css('background-color', 'orangered');
        }


    if (RAexternal_temp <= 15) {
        $('#RAext_temp_block').css('background-color', '#00ffff');
    }
    else
        if (RAexternal_temp > 15 && RAexternal_temp <= 21) {
            $('#RAext_temp_block').css('background-color', 'orange');
        }
        else {
            $('#RAext_temp_block').css('background-color', 'orangered');
        }
};

function RArefresh_internal_external_temp() {
    // int & ext temps + humidity are over two pages - hence two different ID's for each item to be updated
    // heater page ID's = ("RAinternal_temp", "RAinternal_humidity", "RAexternal_temp")
    // water page ID's = ("RAint_temp", "RAint_humidity", "ext_temp")
    // temporary load values for int & ext temp to be changed once low and high bit are known.
    var RAinternal_humidity = RAhumidity;
    var RAinternal_temp = RAIntTemperature;
    var RAexternal_temp = RAExtTemperature;

    document.getElementById("RAint_temp").innerHTML = RAinternal_temp;
    document.getElementById("RAint_humidity").innerHTML = RAinternal_humidity;
    document.getElementById("RAext_temp").innerHTML = RAexternal_temp;

    if (RAinternal_temp <= 15) {
        $('#RAint_temp_block').css('background-color', '#00ffff');
    }
    else
        if (RAinternal_temp > 15 && RAinternal_temp <= 21) {
            $('#RAint_temp_block').css('background-color', 'orange');
        }
        else {
            $('#RAint_temp_block').css('background-color', 'orangered');
        }


    if (RAexternal_temp <= 15) {
        $('#RAext_temp_block').css('background-color', '#00ffff');
    }
    else
        if (RAexternal_temp > 15 && RAexternal_temp <= 21) {
            $('#RAext_temp_block').css('background-color', 'orange');
        }
        else {
            $('#RAext_temp_block').css('background-color', 'orangered');
        }

    if (RAinternal_humidity < 11) {
        $(".RAint_humidity_block").attr('src', "images/water/humidity10.png");
    }
    else if (RAinternal_humidity < 21) {
        $(".RAint_humidity_block").attr('src', "images/water/humidity20.png");
    }
    else if (RAinternal_humidity < 31) {
        $(".RAint_humidity_block").attr('src', "images/water/humidity30.png");
    }
    else if (RAinternal_humidity < 41) {
        $(".RAint_humidity_block").attr('src', "images/water/humidity40.png");
    }
    else if (RAinternal_humidity < 51) {
        $(".RAint_humidity_block").attr('src', "images/water/humidity50.png");
    }
    else if (RAinternal_humidity < 61) {
        $(".RAint_humidity_block").attr('src', "images/water/humidity60.png");
    }
    else if (RAinternal_humidity < 71) {
        $(".RAint_humidity_block").attr('src', "images/water/humidity70.png");
    }
    else if (RAinternal_humidity < 81) {
        $(".RAint_humidity_block").attr('src', "images/water/humidity80.png");
    }
    else if (RAinternal_humidity < 91) {
        $(".RAint_humidity_block").attr('src', "images/water/humidity90.png");
    } else {
        $(".RAint_humidity_block").attr('src', "images/water/humidity100.png");
    }

};


// Below Code is all Sliders Code

var RAdimmer1Slider;
var RAdimmer2Slider;
var RAwasteWaterSlider;
var RAfreshWaterSlider;
var RAleisureBatteryLevelSlider;
var RAvehicleBatteryLevelSlider;
var RAsolarCurrentLevelSlider;
var RAmainsCurrentLevelSlider;

function RAcreate_power_sliders() {

    $("#RAleis-batt-level").ionRangeSlider({
        grid: true,
        from: RALBattV,
        min: 0,
        max: 16,
        step: 0.5,
        prefix: "Leisure :",
        postfix: "V",
        force_edges: true,
        from_fixed: true,
    });
    RAleisureBatteryLevelSlider = $("#RAleis-batt-level").data("ionRangeSlider");

    $("#RAveh-batt-level").ionRangeSlider({
        grid: true,
        from: RAVBattV,
        min: 0,
        max: 16,
        step: 0.5,
        prefix: "Vehicle :",
        postfix: "V",
        force_edges: true,
        from_fixed: true,
    });
    RAvehicleBatteryLevelSlider = $("#RAveh-batt-level").data("ionRangeSlider");

    $("#RAsolar_current_level").ionRangeSlider({
        grid: true,
        from: RAsolAmp,
        min: 0,
        max: 10,
        step: 0.1,
        prefix: "Solar :",
        postfix: "A",
        force_edges: true,
        from_fixed: true,
    });
    RAsolarCurrentLevelSlider = $("#RAsolar_current_level").data("ionRangeSlider");

    $("#RAmains_current_level").ionRangeSlider({
        grid: true,
        from: RAACAmps,
        min: 0,
        max: 20,
        step: 0.5,
        prefix: "Mains :",
        postfix: "A",
        force_edges: true,
        from_fixed: true,
    });
    RAmainsCurrentLevelSlider = $("#RAmains_current_level").data("ionRangeSlider");

    $("#RAselected_battery_current_level").ionRangeSlider({
        grid: true,
        from: RAbattAmp,
        min: -20,
        max: 20,
        step: 0.1,
        prefix: "Selected Battery :",
        postfix: "A",
        force_edges: true,
        from_fixed: true,
    });
    RAselectedBatteryLevelSlider = $("#RAselected_battery_current_level").data("ionRangeSlider");

};

function RAcreate_water_sliders() {

    $("#RAfreshWaterLevel").ionRangeSlider({
        grid: true,
        from: RAFWaterL,
        min: 0,
        max: 100,
        prefix: "Fresh :",
        postfix: "% :Full",
        force_edges: true,
        from_fixed: true,
    });

    RAfreshWaterSlider = $("#RAfreshWaterLevel").data("ionRangeSlider");

    $("#RAwasteWaterLevel").ionRangeSlider({
        grid: true,
        from: RAWWaterL,
        min: 0,
        max: 100,
        prefix: "Waste :",
        postfix: "% :Full",
        force_edges: true,
        from_fixed: true,
    });

    RAwasteWaterSlider = $("#RAwasteWaterLevel").data("ionRangeSlider");
};

function RArefreshpowersliders() {
    RAleisureBatteryLevelSlider.update({
        from: RALBattV,
    });
    RAvehicleBatteryLevelSlider.update({
        from: RAVBattV,
    });
    RAsolarCurrentLevelSlider.update({
        from: RAsolAmp,
    });
    RAmainsCurrentLevelSlider.update({
        from: RAACAmps,
    });
    if (RAbattAState == 0) {
        // if there is a drain on the battery then convert battAmp to negative number
        RAbattAmp = RAbattAmp * -1;
    };
    RAselectedBatteryLevelSlider.update({
        from: RAbattAmp,
    });
};

function RArefreshwatersliders() {
    RAwasteWaterSlider.update({
        from: RAWWaterL,
    });
    RAfreshWaterSlider.update({
        from: RAFWaterL,
    });
};