//Mapping page controls
var uniquePageNumber = "999";

$("#mapping").on("pagecreate", function (event) {
    $(document).ready(function () {
        createMap(uniquePageNumber);
        //LoadSingleVehicleMap(uniquePageNumber, VDAssetID, VDDealerID);
    });

    //galInitMap();
    $("#mydatepicker").datepicker({
        dateFormat: "dd-MM-yy"
    });
    window.dispatchEvent(new Event('resize'));
});


function showOnIos() {
    if (devicePlatform == "iOS") {
        $(".mydatepicker").datepicker("show");
        // for some reason input button does not work on ios platform with Jquery Mobile to display Date Picker.
    }
    // Return back to normal if it is Android i.e. Do Nothing.
}

function UpdateMappingPage() {
    FindSargentTracker();
}

function dealer_locate(gURL) {
    if (devicePlatform == "Android") {
        cordova.InAppBrowser.open(gURL, '_self', 'location=yes'); // Loads in web browser with Done Button which returns to mobile app
    }
    else if (devicePlatform == "iOS") {
        cordova.InAppBrowser.open(gURL, '_blank', 'enableViewportScale=yes,location=no'); // Loads in web browser with Done Button which returns to mobile app
    };
}

