// Page swapping control for DIV declared pages.
var activePage;
autoUpdate = "";
firstload = "true";
var atcTimeCheck = 0;

$(document).on('pagebeforeshow', function () {
    window.clearTimeout(inActivityTimer);
        inActivityTimer = window.setTimeout(function () { changePages(); }, inActivityTimerValue);
    try {
        $("#e5").daterangepicker("close");
        $("#mydatepicker").datepicker("hide");
    } catch (error) {
        // do nothing what so ever...
    }
    activePage = $.mobile.activePage.attr('id')
    if (activePage == "atc") {
        // each time we visit the atc page we need to commence a counter.
        atcTimeCheck = Date.now();
        // Load all of the atc data from current local storage each time we visit the page.
        atcCurrentDuration = window.localStorage.getItem("atcCurrentDuration");
        if (atcCurrentDuration == null) { atcCurrentDuration = 0 } else { atcCurrentDuration = parseFloat(atcCurrentDuration)};

        atcTotalDuration = window.localStorage.getItem("atcTotalDuration");
        if (atcTotalDuration == null) { atcTotalDuration = 0 } else { atcTotalDuration = parseFloat(atcTotalDuration) };

        atcCurrentErrors = window.localStorage.getItem("atcCurrentErrors");
        if (atcCurrentErrors == null) { atcCurrentErrors = 0 } else { atcCurrentErrors = parseFloat(atcCurrentErrors)};

        atcTotalErrors = window.localStorage.getItem("atcTotalErrors");
        if (atcTotalErrors == null) { atcTotalErrors = 0 } else { atcTotalErrors = parseFloat(atcTotalErrors)};

        atcCurrentEvents = window.localStorage.getItem("atcCurrentEvents");
        if (atcCurrentEvents == null) { atcCurrentEvents = 0 } else {atcCurrentEvents = parseFloat(atcCurrentEvents) };

        atcTotalEvents = window.localStorage.getItem("atcTotalEvents");
        if (atcTotalEvents == null) { atcTotalEvents = 0 } else { atcTotalEvents = parseFloat(atcTotalEvents) };

        atcCurrentInterventions = window.localStorage.getItem("atcCurrentInterventions");
        if (atcCurrentInterventions == null) { atcCurrentInterventions = 0 } else { atcCurrentInterventions = parseFloat (atcCurrentInterventions) };

        atcTotalInterventions = window.localStorage.getItem("atcTotalInterventions");
        if (atcTotalInterventions == null) { atcTotalInterventions = 0 } else { atcTotalInterventions = parseFloat(atcTotalInterventions) };
    }
    if ((activePage == "water") || (activePage == "dometicFridge") || (activePage == "dometicAirCon") || (activePage == "trumaACAirCon") || (activePage == "lighting") || (activePage == "power") || (activePage == "heating") || (activePage == "fridge") || (activePage == "aircon") || (activePage == "heating_Alde") || (activePage == "heating_Truma") || (activePage == "heating_Whale") || (activePage == "atc")) {
        firstload = "true";
        if (transmitStatus == 99) {/* we are not connected so leave status at 99 */ } else { transmitStatus = transmitID11SwitchPress; /* we are connected so reset status to allow page to update */ };
        closeTimers();
        confirmType = 0;
        writeconfirmation = -5;
        memFlag1 = "";
        memFlag2 = "";
        memFlag3 = "";
        memFlag4 = "";
        memFlag5 = "";
        memFlag6 = "";
        refreshpages();
        pageLoadTimers();
    }
       else  { // The rest of the pages do not require bluetooth updates.
        firstload = "true";
        //if (transmitStatus == 99) {/* we are not connected so leave status at 99 */ } else { transmitStatus = transmitID11SwitchPress; /* we are connected so reset status to allow page to update */ };
        if (transmitStatus == 99) {/* we are not connected so leave status at 99 */ } else { transmitStatus = 0; /* testing to see if works better as 0 */};
        closeTimers();
        confirmType = 0;
        writeconfirmation = -5;
        memFlag1 = "";
        memFlag2 = "";
        memFlag3 = "";
        memFlag4 = "";
        memFlag5 = "";
        memFlag6 = "";
        refreshpages(); // This is correct and required for all new pages.
        pageLoadTimers();
    };
});

$("div[data-role=page]").bind("pagebeforeshow", function (e, data) {
    $.mobile.silentScroll(0);
    $.mobile.changePage.defaults.transition = 'none';
});
