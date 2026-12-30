// Financial graph - Representing Battery Voltage

var LeisureV_data = [];
var VehicleV_data = [];
var SargentFreshTank_data = [];
var SargentWasteTank_data = [];
var SargentIntTemp_data = [];
var SargentExtTemp_data = [];
var VehicleHistory_data;
var PointCount;
var GraphNeverLoaded = "true";
var DataLoaded = "false";

$(function () {
    $("#e5").daterangepicker({
        onChange: function () { Updater(); }
    });
    $('#drp_autogen0').hide();
    $('#drp_autogen0').text("Select date range...");
    $("#leisure_collapsible").on("collapsibleexpand", function () {
            $('#leisuregraph').highcharts().reflow();
    });
    $("#vehicle_collapsible").on("collapsibleexpand", function () {
        $('#vehiclegraph').highcharts().reflow();
    });
    $("#fresh_collapsible").on("collapsibleexpand", function () {
        $('#freshgraph').highcharts().reflow();
    });
    $("#waste_collapsible").on("collapsibleexpand", function () {
        $('#wastegraph').highcharts().reflow();
    });
    $("#int_temp_collapsible").on("collapsibleexpand", function () {
        $('#inttempgraph').highcharts().reflow();
    });
    $("#ext_temp_collapsible").on("collapsibleexpand", function () {
        $('#exttempgraph').highcharts().reflow();
    });
    BlockGraphs(); // Disable all graph drop downs to begin with.
});

function ShowDatePicker() {
    // Requires control wrapper to stop button being pressed if data has not been downloaded
    if (DataLoaded != "true")  {
        navigator.notification.alert(
    'Please Download the vehicle data first.',  // message
    alertDismissed,         // callback
    'Swift Command',            // title
    'Done'                  // buttonName
);
        return;
    };
    $("#e5").daterangepicker("open");
}

function BlockGraphs() {
    $("#leisure_collapsible").addClass('ui-disabled');
    $("#vehicle_collapsible").addClass('ui-disabled');
    $("#fresh_collapsible").addClass('ui-disabled');
    $("#waste_collapsible").addClass('ui-disabled');
    $("#int_temp_collapsible").addClass('ui-disabled');
    $("#ext_temp_collapsible").addClass('ui-disabled');
}

function OpenGraphs() {
    $("#leisure_collapsible").removeClass('ui-disabled');
    $("#vehicle_collapsible").removeClass('ui-disabled');
    $("#fresh_collapsible").removeClass('ui-disabled');
    $("#waste_collapsible").removeClass('ui-disabled');
    $("#int_temp_collapsible").removeClass('ui-disabled');
    $("#ext_temp_collapsible").removeClass('ui-disabled');
}

function Updater() {

var testing = $("#e5").daterangepicker("getRange");
var startdate = testing.start;
var enddate = testing.end;
$("#drp_autogen0").text(moment(startdate).format('ll') + ' - ' + moment(enddate).format('ll'));
$(".graphbutton").attr('src', "images/Graph/Graph_create_on.png");
}

function GetGraphDates() {
    if (DataLoaded == "false") {
        navigator.notification.alert(
'You must download the vehicle history before you can create the graphs.',  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);
        return;
    }

    BlockGraphs();
    var test2 = $("#drp_autogen0").text();
    if (test2 == "Select date range...") {
        $("#e5").daterangepicker("open");
        return;
    }
 
    var testing = $("#e5").daterangepicker("getRange");
    var startdate = testing.start;
    var enddate = testing.end;
    HistoryRangeSelector(startdate, enddate);
}

function HistoryRangeSelector(startdate, enddate) {
    if (GraphNeverLoaded == "false") {
        RemoveAllChartData();
    }

    PointCount = 0;
    $.each(VehicleHistory_data, function (i, obj) {

        if ((Date.parse(obj.FixTime) >= Date.parse(startdate)) && (Date.parse(obj.FixTime) <= (Date.parse(enddate) + 86400000))) {
            PointCount++;
            LeisureV_data.push([Date.parse(obj.FixTime), obj.LeisureVoltage]);
            VehicleV_data.push([Date.parse(obj.FixTime), obj.VehicleVoltage]);
            SargentFreshTank_data.push([Date.parse(obj.FixTime), obj.SargentFreshTankLevel]);
            SargentWasteTank_data.push([Date.parse(obj.FixTime), obj.SargentWasteTankLevel]);
            SargentIntTemp_data.push([Date.parse(obj.FixTime), obj.SargentIntTemp]);
            SargentExtTemp_data.push([Date.parse(obj.FixTime), obj.SargentExtTemp]);
        }
    });

    CreateGraphData(LeisureV_data, VehicleV_data, SargentFreshTank_data, SargentWasteTank_data, SargentIntTemp_data, SargentExtTemp_data);
}

function DestroyAllCharts() {
    try {
    $('#leisuregraph').highcharts().destroy();
    $('#vehiclegraph').highcharts().destroy();
    $('#freshgraph').highcharts().destroy();
    $('#wastegraph').highcharts().destroy();
    $('#inttempgraph').highcharts().destroy();
    $('#exttempgraph').highcharts().destroy();
    } catch (error) {
        // do nothing this is just here so we do not fall over...
    }
}

function RemoveAllChartData() {
    LeisureV_data = [];
    VehicleV_data = [];
    SargentFreshTank_data = [];
    SargentWasteTank_data = [];
    SargentIntTemp_data = [];
    SargentExtTemp_data = [];
}

function LoadAllHistory() {
    RAshowdelaytimer("graph", "Downloading History...");
    var aID = VDAssetID; // Only looks for users current selected VDAssetID;
    var uriTrackers = 'https://swiftcommand.azurewebsites.net/api/AppGraphAPI/GetGraph';

    uriTrackers = uriTrackers;

    $.ajax({
        dataType: "json",
        url: uriTrackers,
        headers: { 'Authorization': 'Basic ' + btoa(UDlogin + ':' + UDpassword + ':' + aID) },
        timeout: 10000 //10 second timeout
    })
            .done(function (data) {
                datalength = data.length;
                VehicleHistory_data = data;
                RAhidedelaytimer("graph");
                $("#gethistory").addClass('ui-disabled');
                DataLoaded = "true";
                $(".calendarDatePicker").attr('src', "images/Graph/Graph_date_picker_on.png");
                navigator.notification.alert(
'Data downloaded Successfully. Now select a date range.',  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);
            })
        .fail(function (jqXHR, textStatus, err) {
            RAhidedelaytimer("graph");
            var notificationMessage = "";
            if (err == "Forbidden") {
                notificationMessage = "Please check your username and password entered on the account page.";
            } else {
                notificationMessage = "There was a problem connecting to the remote Server please try again. Please check that you have an active internet connection."
            }
            navigator.notification.alert(
    notificationMessage,  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);
        });
}

function CreateGraphData(LeisureV_data, VehicleV_data, SargentFreshTank_data, SargentWasteTank_data, SargentIntTemp_data, SargentExtTemp_data) {
    GraphNeverLoaded = "false";
    //Leisure Graph
    $('#leisuregraph').highcharts({
        chart: {
            type: 'spline',
            zoomType: 'x'
        },
        credits: {
            enabled: false
        },
        title: {
            text: 'Pinch the chart to zoom in'
        },
        xAxis: {
            type: 'datetime',
            dateTimeLabelFormats: { // don't display the dummy year
                month: '%e. %b',
                year: '%b'
            },
            title: {
                enabled: false
            }
        },
        yAxis: {
            title: {
                text: 'Voltage (V)'
            },
            min:0,
        },
        tooltip: {
            headerFormat: '<b>{series.name}</b><br>',
            pointFormat: '{point.x:%e. %b}: {point.y:.1f} V'
        },
        plotOptions: {
            spline: {
                marker: {
                    enabled: true
                }
            }
        },
        legend: {
            enabled: false
        },

        series: [{
            name: 'Leisure Battery',
            color: '#00CCFF',
            data: LeisureV_data
        }]
    })

    // Vehicle Graph
    $('#vehiclegraph').highcharts({
        chart: {
            type: 'spline',
            zoomType: 'x'
        },
        credits: {
            enabled: false
        },
        title: {
            text: 'Pinch the chart to zoom in'
        },
        xAxis: {
            type: 'datetime',
            dateTimeLabelFormats: { // don't display the dummy year
                month: '%e. %b',
                year: '%b'
            },
            title: {
                enabled: false
            }
        },
        yAxis: {
            title: {
                text: 'Voltage (V)'
            },
            min:0,
        },
        tooltip: {
            headerFormat: '<b>{series.name}</b><br>',
            pointFormat: '{point.x:%e. %b}: {point.y:.1f} V'
        },
        plotOptions: {
            spline: {
                marker: {
                    enabled: true
                }
            }
        },
        legend: {
            enabled: false
        },

        series: [{
            name: 'Vehicle Battery',
            color: '#00CCFF',
            data: VehicleV_data
        }]
    })

    // Fresh Water Graph
    $('#freshgraph').highcharts({
        chart: {
            type: 'spline',
            zoomType: 'x'
        },
        credits: {
            enabled: false
        },
        title: {
            text: 'Pinch the chart to zoom in'
        },
        xAxis: {
            type: 'datetime',
            dateTimeLabelFormats: { // don't display the dummy year
                month: '%e. %b',
                year: '%b'
            },
            title: {
                enabled: false
            }
        },
        yAxis: {
            title: {
                text: 'Level (%)'
            },
            min: 0,
        },
        tooltip: {
            headerFormat: '<b>{series.name}</b><br>',
            pointFormat: '{point.x:%e. %b}: {point.y:.1f} V'
        },
        plotOptions: {
            spline: {
                marker: {
                    enabled: true
                }
            }
        },
        legend: {
            enabled: false
        },

        series: [{
            name: 'Fresh Level',
            color: '#00CCFF',
            data: SargentFreshTank_data
        }]
    })

    //Waste Water Graph
    $('#wastegraph').highcharts({
                chart: {
            type: 'spline',
            zoomType: 'x'
        },
        credits: {
            enabled: false
        },
        title: {
            text: 'Pinch the chart to zoom in'
        },
        xAxis: {
            type: 'datetime',
            dateTimeLabelFormats: { // don't display the dummy year
                month: '%e. %b',
                year: '%b'
            },
            title: {
                enabled: false
            }
        },
        yAxis: {
            title: {
                text: 'Level (%)'
            },
            min: 0,
        },
        tooltip: {
            headerFormat: '<b>{series.name}</b><br>',
            pointFormat: '{point.x:%e. %b}: {point.y:.1f} V'
        },
        plotOptions: {
            spline: {
                marker: {
                    enabled: true
                }
            }
        },
        legend: {
            enabled: false
        },

        series: [{
            name: 'Waste Level',
            color: '#F5B70F',
            data: SargentWasteTank_data
        }]
    })

    //Internal Temperature Graph
    $('#inttempgraph').highcharts({
        chart: {
            type: 'spline',
            zoomType: 'x'
        },
        credits: {
            enabled: false
        },
        title: {
            text: 'Pinch the chart to zoom in'
        },
        xAxis: {
            type: 'datetime',
            dateTimeLabelFormats: { // don't display the dummy year
                month: '%e. %b',
                year: '%b'
            },
            title: {
                enabled: false
            }
        },
        yAxis: {
            title: {
                text: 'Temp (C)'
            },
        },
        tooltip: {
            headerFormat: '<b>{series.name}</b><br>',
            pointFormat: '{point.x:%e. %b}: {point.y:.1f} C'
        },
        plotOptions: {
            spline: {
                marker: {
                    enabled: true
                }
            }
        },
        legend: {
            enabled: false
        },

        series: [{
            name: 'Internal Temp',
            color: '#00CCFF',
            data: SargentIntTemp_data
        }]
    })

    //External Temperature Graph
    $('#exttempgraph').highcharts({
        chart: {
            type: 'spline',
            zoomType: 'x'
        },
        credits: {
            enabled: false
        },
        title: {
            text: 'Pinch the chart to zoom in'
        },
        xAxis: {
            type: 'datetime',
            dateTimeLabelFormats: { // don't display the dummy year
                month: '%e. %b',
                year: '%b'
            },
            title: {
                enabled: false
            }
        },
        yAxis: {
            title: {
                text: 'Temp (C)'
            },
        },
        tooltip: {
            headerFormat: '<b>{series.name}</b><br>',
            pointFormat: '{point.x:%e. %b}: {point.y:.1f}C'
        },
        plotOptions: {
            spline: {
                marker: {
                    enabled: true
                }
            }
        },
        legend: {
            enabled: false
        },

        series: [{
            name: 'External Temp',
            color: '#00CCFF',
            data: SargentExtTemp_data
        }]
    })

    navigator.notification.alert(
'The graphs are now created please click on the tabs to view them.',  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);
    OpenGraphs();
    }
