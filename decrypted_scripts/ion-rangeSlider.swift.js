//
// Produce Range Sliders & settings
//

var dimmer1Slider;
var dimmer2Slider;
var wasteWaterSlider;
var freshWaterSlider;
var leisureBatteryLevelSlider;
var vehicleBatteryLevelSlider;
var solarCurrentLevelSlider;
var mainsCurrentLevelSlider;

function create_power_sliders() {

    $("#leis-batt-level").ionRangeSlider({
        grid: true,
        from: LBattV,
        min: 0,
        max: 16,
        step: 0.5,
        prefix: "Leisure :",
        postfix: "V",
        force_edges: true,
        from_fixed: true,
    });
    leisureBatteryLevelSlider = $("#leis-batt-level").data("ionRangeSlider");

    $("#veh-batt-level").ionRangeSlider({
        grid: true,
        from: VBattV,
        min: 0,
        max: 16,
        step: 0.5,
        prefix: "Vehicle :",
        postfix: "V",
        force_edges: true,
        from_fixed: true,
    });
    vehicleBatteryLevelSlider = $("#veh-batt-level").data("ionRangeSlider");

    $("#solar_current_level").ionRangeSlider({
        grid: true,
        from: solAmp,
        min: 0,
        max: 10,
        step: 0.1,
        prefix: "Solar :",
        postfix: "A",
        force_edges: true,
        from_fixed: true,
    });
    solarCurrentLevelSlider = $("#solar_current_level").data("ionRangeSlider");

    $("#mains_current_level").ionRangeSlider({
        grid: true,
        from: ACAmps,
        min: 0,
        max: 20,
        step: 0.5,
        prefix: "Mains :",
        postfix: "A",
        force_edges: true,
        from_fixed: true,
    });
    mainsCurrentLevelSlider = $("#mains_current_level").data("ionRangeSlider");

    $("#selected_battery_current_level").ionRangeSlider({
        grid: true,
        from: battAmp,
        min: -20,
        max: 20,
        step: 0.1,
        prefix: "Selected Battery :",
        postfix: "A",
        force_edges: true,
        from_fixed: true,
    });
    selectedBatteryLevelSlider = $("#selected_battery_current_level").data("ionRangeSlider");

};

function create_water_sliders() {

    $("#freshWaterLevel").ionRangeSlider({
        grid: true,
        from: FWaterL,
        min: 0,
        max: 100,
        prefix: "Fresh :",
        postfix: "% :Full",
        force_edges: true,
        from_fixed: true,
    });

    freshWaterSlider = $("#freshWaterLevel").data("ionRangeSlider");

    $("#wasteWaterLevel").ionRangeSlider({
        grid: true,
        from: WWaterL,
        min: 0,
        max: 100,
        prefix: "Waste :",
        postfix: "% :Full",
        force_edges: true,
        from_fixed: true,
    });

    wasteWaterSlider = $("#wasteWaterLevel").data("ionRangeSlider");
};

function create_dimmer_sliders() {

    $("#dimmer1Level").ionRangeSlider({
        grid: true,
        from: dim1Level,
        min: 0,
        max: 100,
        step: 5,
        prefix: "Dim1 :",
        postfix: "%",
        force_edges: true,
        onFinish: function (data) {
            dim1Slider();
        },

    });

    dimmer1Slider = $("#dimmer1Level").data("ionRangeSlider");

    $("#dimmer2Level").ionRangeSlider({
        grid: true,
        from: dim2Level,
        min: 0,
        max: 100,
        step: 5,
        prefix: "Dim2 :",
        postfix: "%",
        force_edges: true,
        onFinish: function (data) {
            dim2Slider();
        },
    });

    dimmer2Slider = $("#dimmer2Level").data("ionRangeSlider");
};