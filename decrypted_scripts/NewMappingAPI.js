// All Mapping Functions to be placed within here.
var AppUriTrackers = 'https://swiftcommand.azurewebsites.net/api/AppMapping/';
var VehiclePoints = []; // Single Vehicle Maps are now an Array and can be accessed globally.
var AssetPoints = []; // Single Asset Maps are now an Array and can be accessed globally.
var theMap = []; // Single Asset Maps are now an Array and can be accessed globally.
var markersArray = []; // Maps with multi points data points added to page specific array.
var openPopupNo = [];
var locationNo = [];
var MapBtns = [];
var singleVehicleMap;
var mapSuccess = false;

// Create Motorhome Icon Group
var MotorhomeIcon = L.Icon.extend({
    options: {
        shadowUrl: 'scripts/Leaflet/images/marker-shadow.png',
        iconSize: [30.75, 15.75],  // original size is 41 x 21 scaled down to 3/4 of the size.
        shadowSize: [25, 32],
        shadowAnchor: [12, 21],
        popupAnchor: [0, -5]
    }
});

// Create Caravan Icon Group
var CaravanIcon = L.Icon.extend({
    options: {
        shadowUrl: 'scripts/Leaflet/images/marker-shadow.png',
        iconSize: [24.75, 15.75],  // original size is 33 x 21 scaled down to 3/4 of the size.
        shadowSize: [25, 32],
        shadowAnchor: [12, 21],
        popupAnchor: [0, -5]
    }
});

var DealerIcon = L.Icon.extend({
    options: {
        shadowUrl: 'scripts/Leaflet/images/DealerPinShadow.png',
        iconSize: [12, 20],
        iconAnchor: [6, 20],
        shadowSize: [22, 20],
        popupAnchor: [0, -15]
    }
});

var PoiIcon = L.Icon.extend({
    options: {
        shadowUrl: 'scripts/Leaflet/images/DealerPinShadow.png',
        iconSize: [12, 20],
        iconAnchor: [6, 20],
        shadowSize: [22, 20],
        popupAnchor: [0, -15]
    }
});

var CarIcon = L.Icon.extend({
    options: {
        shadowUrl: 'scripts/Leaflet/images/marker-shadow.png',
        iconSize: [30.75, 15.75],  // original size is 41 x 21 scaled down to 3/4 of the size.
        shadowSize: [25, 32],
        shadowAnchor: [12, 21],
        popupAnchor: [0, -5]
    }
});

// Assign Poi Icon Names to Pictures
var CCC_ILSIcon = new PoiIcon({ iconUrl: 'scripts/Leaflet/images/CCC-ILS.png' });
var CCC_CSIcon = new PoiIcon({ iconUrl: 'scripts/Leaflet/images/CCC-CS.png' });
var CCC_CSCSIcon = new PoiIcon({ iconUrl: 'scripts/Leaflet/images/CCC-CSCS.png' });
var CCC_FSIcon = new PoiIcon({ iconUrl: 'scripts/Leaflet/images/CCC-FS.png' });

// Assign Motorhome Icon Names to Pictures
var blueMotorHomeIcon = new MotorhomeIcon({ iconUrl: 'scripts/Leaflet/images/mh-blue-marker-icon.png' });
var redMotorHomeIcon = new MotorhomeIcon({ iconUrl: 'scripts/Leaflet/images/mh-red-marker-icon.png' });
var greenMotorHomeIcon = new MotorhomeIcon({ iconUrl: 'scripts/Leaflet/images/mh-green-marker-icon.png' });
var orangeMotorHomeIcon = new MotorhomeIcon({ iconUrl: 'scripts/Leaflet/images/mh-orange-marker-icon.png' });

// Assign Caravan Icon Names to Pictures
var blueCaravanIcon = new CaravanIcon({ iconUrl: 'scripts/Leaflet/images/ca-blue-marker-icon.png' });
var redCaravanIcon = new CaravanIcon({ iconUrl: 'scripts/Leaflet/images/ca-red-marker-icon.png' });
var greenCaravanIcon = new CaravanIcon({ iconUrl: 'scripts/Leaflet/images/ca-green-marker-icon.png' });
var orangeCaravanIcon = new CaravanIcon({ iconUrl: 'scripts/Leaflet/images/ca-orange-marker-icon.png' });

// Asign Dealer Icon Names to Pictures
var blueDealerIcon = new DealerIcon({ iconUrl: 'scripts/Leaflet/images/DealerBlue.png' });
var greenDealerIcon = new DealerIcon({ iconUrl: 'scripts/Leaflet/images/DealerGreen.png' });
var yellowDealerIcon = new DealerIcon({ iconUrl: 'scripts/Leaflet/images/DealerYellow.png' });
var redDealerIcon = new DealerIcon({ iconUrl: 'scripts/Leaflet/images/DealerRed.png' });

// Assign Car Icon Names to Pictures
var blueCarIcon = new CarIcon({ iconUrl: 'scripts/Leaflet/images/test-blue-marker-icon.png' });
var redCarIcon = new CarIcon({ iconUrl: 'scripts/Leaflet/images/test-red-marker-icon.png' });
var greenCarIcon = new CarIcon({ iconUrl: 'scripts/Leaflet/images/test-green-marker-icon.png' });
var orangeCarIcon = new CarIcon({ iconUrl: 'scripts/Leaflet/images/test-orange-marker-icon.png' });

function createMap(uniquePageNumber) {
    singleVehicleMap = InitializeMap(uniquePageNumber);
}

function LoadSingleVehicleMap(uniquePageNumber, AssetID, Customer_Dealer_ID) {
    //var singleVehicleMap = InitializeMap(uniquePageNumber);
    if (mapSuccess == false) {
        LoadDealerData(Customer_Dealer_ID, uniquePageNumber, function (DealerMarkerGroup) {
            if (DealerMarkerGroup == "Fail") {
                navigator.notification.alert(
        'Failed to Load Data for Dealer Markers',  // message
        alertDismissed,         // callback
        'Swift Command',            // title
        'Done'                  // buttonName
        );
                return;
            }
            LoadPoiData(function (PoiMarkerGroup_CCC_ILS, PoiMarkerGroup_CCC_CS, PoiMarkerGroup_CCC_CSCS, PoiMarkerGroup_CCC_FS) {
                if (PoiMarkerGroup_CCC_ILS == "Fail") {
                    navigator.notification.alert(
                    'Failed to Load Data for Poi Markers',  // message
                    alertDismissed,         // callback
                    'Swift Command',            // title
                    'Done'                  // buttonName
                    );
                    return;
                }
                LoadSinglePointData(AssetID, uniquePageNumber, function (VehiclePoints) {
                    if (VehiclePoints == "Fail") {
                        navigator.notification.alert(
                        'Failed to Load Data for Vehicle',  // message
                        alertDismissed,         // callback
                        'Swift Command',            // title
                        'Done'                  // buttonName
                        );
                        return;
                    } else if (VehiclePoints == "Null") {
                        navigator.notification.alert(
                        'Can not display data due to security policy.',  // message
                        alertDismissed,         // callback
                        'Swift Command',            // title
                        'Done'                  // buttonName
                        );
                        return;
                    }
                    // Move below section to next loading function i.e. Motorhomes.
                    VehiclePoints.addTo(singleVehicleMap);
                    MapButtons(uniquePageNumber);
                    MapBtns[uniquePageNumber].disable();
                    //singleVehicleMap.addLayer(VehiclePoints); // This should be added on final loading.
                    // To Declare after all data is loaded.
                    var baseLayers = { // This is the very first layer the actual Map we do not added it to the controls as we do not want users to toggle it off.
                    };
                    var overlayMaps = { // We can Add any layers we want into here and then toggle them on/off. i.e. Caravans and Motorhomes
                        "Dealer Locations": DealerMarkerGroup,
                        "CCC Club Sites": PoiMarkerGroup_CCC_CS,
                        "CCC Certified Sites": PoiMarkerGroup_CCC_CSCS,
                        "CCC Independent Listed Sites": PoiMarkerGroup_CCC_ILS,
                        "CCC Forest Sites": PoiMarkerGroup_CCC_FS
                    };
                    L.control.layers(baseLayers, overlayMaps).addTo(singleVehicleMap).setPosition('topleft');
                    singleVehicleMap.fitBounds(VehiclePoints.getBounds());
                    mapSuccess = true;
                });
            });
        });
    } else {
        GetLatestPosition();

    }
}


function LoadSingleAssetMap(uniquePageNumber, AssetID, Customer_Dealer_ID) {
    var singleAssetMap = InitializeMap(uniquePageNumber);
    LoadDealerData(Customer_Dealer_ID, uniquePageNumber, function (DealerMarkerGroup) {
        if (DealerMarkerGroup == "Fail") {
            // We need a failure function within here.
            window.alert("Failed to Load Data for Dealer Markers");
            return;
        }
        LoadPoiData(function (PoiMarkerGroup_CCC_ILS, PoiMarkerGroup_CCC_CS, PoiMarkerGroup_CCC_CSCS, PoiMarkerGroup_CCC_FS) {
            if (PoiMarkerGroup_CCC_ILS == "Fail") {
                // We need a failure function within here.
                window.alert("Failed to Load Data for Poi Markers");
                return;
            }
            LoadSingleAssetData(AssetID, uniquePageNumber, function (AssetPoints) {
                if (AssetPoints == "Fail") {
                    // We need a failure function within here.
                    window.alert("Failed to Load Data for Asset");
                    return;
                } else if (AssetPoints == "Null") {
                    window.alert("Can not display data due to security policy.");
                    return;
                }
                // Move below section to next loading function i.e. Motorhomes.
                AssetPoints.addTo(singleAssetMap);
                MapButtons(uniquePageNumber);
                MapBtns[uniquePageNumber].disable();
                //singleVehicleMap.addLayer(AssetPoints); // This should be added on final loading.
                // To Declare after all data is loaded.
                var baseLayers = { // This is the very first layer the actual Map we do not added it to the controls as we do not want users to toggle it off.
                };
                var overlayMaps = { // We can Add any layers we want into here and then toggle them on/off. i.e. Caravans and Motorhomes
                    "Dealer Locations": DealerMarkerGroup,
                    "CCC Club Sites": PoiMarkerGroup_CCC_CS,
                    "CCC Certified Sites": PoiMarkerGroup_CCC_CSCS,
                    "CCC Independent Listed Sites": PoiMarkerGroup_CCC_ILS,
                    "CCC Forest Sites": PoiMarkerGroup_CCC_FS
                };
                L.control.layers(baseLayers, overlayMaps).addTo(singleAssetMap).setPosition('topleft');
                singleAssetMap.fitBounds(AssetPoints.getBounds());
            });
        });
    });
}



function DealerMapView(Model, Customer_Dealer_ID, uniquePageNumber) {
    // This is for only showing a single Dealer on the map and loading of data is done via the Model from the view not using Ajax.
    var theMap = InitializeMap(uniquePageNumber);
    LoadDealerData(Customer_Dealer_ID, uniquePageNumber, function (DealerMarkerGroup) {
        if (DealerMarkerGroup == "Fail") {
            // We need a failure function within here.
            window.alert("Failed to Load Data for Markers");
            return;
        }
        var dealerMarker = L.layerGroup().addTo(theMap);

        // We need to check if Lat and Long are valid numbers before we add any points.
        if (Model.Lat != null && Model.Long != null) {
            if (!isNaN(Model.Lat) && !isNaN(Model.Long)) {
                theMap.setView([Model.Lat, Model.Long], 6);
                var MarkerPopUpText = CreateDealerMarker(Model, uniquePageNumber);
                var Marker = L.marker([Model.Lat, Model.Long], { icon: redDealerIcon }).addTo(dealerMarker).bindPopup(MarkerPopUpText).openPopup();
            } else {
                theMap.setView([52.229412, 0.142036], 6);
            }
        } else {
            theMap.setView([52.229412, 0.142036], 6);
        }
        var baseLayers = { // This is the very first layer the actual Map we do not added it to the controls as we do not want users to toggle it off.
        };
        var overlayMaps = { // We can Add any layers we want into here and then toggle them on/off. i.e. Caravans and Motorhomes
            "Dealer Locations": DealerMarkerGroup
        };
        L.control.layers(baseLayers, overlayMaps).addTo(theMap).setPosition('topleft');
    });
}


function GetLatestPosition() {
    var AssetID = VDAssetID;
    var Customer_Dealer_ID = VDDealerID;
    $("#MultiPointInfo" + uniquePageNumber).text("");
    MapBtns[uniquePageNumber].disable();
    //window.alert(layerID[uniquePageNumber]);
    VehiclePoints[uniquePageNumber].remove();
    LoadSinglePointData(AssetID, uniquePageNumber, function (VehiclePoints) {
        // Move below section to next loading function i.e. Motorhomes.
        VehiclePoints.addTo(theMap[uniquePageNumber]);

        theMap[uniquePageNumber].fitBounds(VehiclePoints.getBounds());
    });
};

function GetLatestAssetPosition(uniquePageNumber, AssetID, Customer_Dealer_ID) {
    $("#MultiPointInfo" + uniquePageNumber).text("");
    MapBtns[uniquePageNumber].disable();
    AssetPoints[uniquePageNumber].remove();
    LoadSingleAssetData(AssetID, uniquePageNumber, function (AssetPoints) {
        // Move below section to next loading function i.e. Motorhomes.
        AssetPoints.addTo(theMap[uniquePageNumber]);

        theMap[uniquePageNumber].fitBounds(AssetPoints.getBounds());
    });
};

function GetSelectedDay() {
    var AssetID = VDAssetID;
    var Customer_Dealer_ID = VDDealerID;
    var selectedDay = document.getElementById("mydatepicker").value;
    if (selectedDay == "Select date") {
        // Open Date Picker and force user to select a date.
        $(".mydatepicker").datepicker("show");
        return;
    }

    MapBtns[uniquePageNumber].enable();
    //window.alert(layerID[uniquePageNumber]);
    VehiclePoints[uniquePageNumber].remove();
    markersArray[uniquePageNumber] = [];
    openPopupNo[uniquePageNumber] = 0;
    locationNo[uniquePageNumber] = 0;
    LoadHistoricPointData(AssetID, uniquePageNumber, selectedDay, function (VehiclePoints, total) {
        if (VehiclePoints == "Fail") {
            navigator.notification.alert(
               'Failed to Load Data for Vehicle',  // message
               alertDismissed,         // callback
               'Swift Command',            // title
               'Done'                  // buttonName
               );
            return;
        } else if (VehiclePoints == "Null") {
            navigator.notification.alert(
               'Can not display data due to security policy.',  // message
               alertDismissed,         // callback
               'Swift Command',            // title
               'Done'                  // buttonName
               );
            return;
        } else if (VehiclePoints == "NoData") {
            navigator.notification.alert(
   'No data found for selected date.',  // message
   alertDismissed,         // callback
   'Swift Command',            // title
   'Done'                  // buttonName
   );
            return;
        }
        VehiclePoints.addTo(theMap[uniquePageNumber]);

        theMap[uniquePageNumber].fitBounds(VehiclePoints.getBounds());
    });
};


function GetSelectedAssetDay(uniquePageNumber, AssetID, Customer_Dealer_ID) {
    var selectedDay = $('#datetimepicker1Page' + uniquePageNumber).val();
    MapBtns[uniquePageNumber].enable();
    //window.alert(layerID[uniquePageNumber]);
    AssetPoints[uniquePageNumber].remove();
    markersArray[uniquePageNumber] = [];
    openPopupNo[uniquePageNumber] = 0;
    locationNo[uniquePageNumber] = 0;

    LoadHistoricAssetPointData(AssetID, uniquePageNumber, selectedDay, function (AssetPoints, total) {
        if (AssetPoints == "Fail") {
            // We need a failure function within here.
            window.alert("Failed to Load Data for Asset");
            return;
        } else if (AssetPoints == "Null") {
            window.alert("Can not display data due to security policy.");
            return;
        } else if (AssetPoints == "NoData") {
            window.alert("No data found for selected date.");
            return;
        }
        // Move below section to next loading function i.e. Motorhomes.
        AssetPoints.addTo(theMap[uniquePageNumber]);

        theMap[uniquePageNumber].fitBounds(AssetPoints.getBounds());
    });
};

function LoadFleetMap(uniquePageNumber) {
    var fleetMap = InitializeMap(uniquePageNumber);

    LoadDealerData(1, uniquePageNumber, function (DealerMarkerGroup) {
        if (DealerMarkerGroup == "Fail") {
            // We need a failure function within here.
            window.alert("Failed to Load Data for Dealer Markers");
            return;
        }
        LoadPoiData(function (PoiMarkerGroup_CCC_ILS, PoiMarkerGroup_CCC_CS, PoiMarkerGroup_CCC_CSCS, PoiMarkerGroup_CCC_FS) {
            if (PoiMarkerGroup_CCC_ILS == "Fail") {
                // We need a failure function within here.
                window.alert("Failed to Load Data for Poi Markers");
                return;
            }
            LoadFleetData(function (AllVehiclesMarkerClusterGroup, caravanCount, motorhomeCount, total) {
                if (DealerMarkerGroup == "Fail" || AllVehiclesMarkerClusterGroup == "Fail") {
                    // We need a failure function within here.
                    window.alert("Failed to Load Data for Markers");
                    return;
                }
                // Move below section to next loading function i.e. Motorhomes.
                fleetMap.addLayer(AllVehiclesMarkerClusterGroup); // This should be added on final loading.
                // To Declare after all data is loaded.
                var baseLayers = { // This is the very first layer the actual Map we do not added it to the controls as we do not want users to toggle it off.
                };
                var overlayMaps = { // We can Add any layers we want into here and then toggle them on/off. i.e. Caravans and Motorhomes
                    "Vehicles": AllVehiclesMarkerClusterGroup,
                    "Dealer Locations": DealerMarkerGroup,
                    "CCC Club Sites": PoiMarkerGroup_CCC_CS,
                    "CCC Certified Sites": PoiMarkerGroup_CCC_CSCS,
                    "CCC Independent Listed Sites": PoiMarkerGroup_CCC_ILS,
                    "CCC Forest Sites": PoiMarkerGroup_CCC_FS
                };
                L.control.layers(baseLayers, overlayMaps).addTo(fleetMap).setPosition('topleft');
                fleetMap.fitBounds(AllVehiclesMarkerClusterGroup.getBounds());
                $("#caravanViewCount").text("  =  " + caravanCount + " / ");
                $("#motorhomeViewCount").text("  =  " + motorhomeCount + " : Total Vehicles - " + total);
                $("#fleetTotal").text("Total Vehicles - " + total);
            });
        });
    });
}

function LoadAssetFleetMap(uniquePageNumber) {
    var fleetAssetMap = InitializeMap(uniquePageNumber);

    LoadDealerData(1, uniquePageNumber, function (DealerMarkerGroup) {
        if (DealerMarkerGroup == "Fail") {
            // We need a failure function within here.
            window.alert("Failed to Load Data for Dealer Markers");
            return;
        }
        LoadPoiData(function (PoiMarkerGroup_CCC_ILS, PoiMarkerGroup_CCC_CS, PoiMarkerGroup_CCC_CSCS, PoiMarkerGroup_CCC_FS) {
            if (PoiMarkerGroup_CCC_ILS == "Fail") {
                // We need a failure function within here.
                window.alert("Failed to Load Data for Poi Markers");
                return;
            }
            LoadFleetAssetData(function (AllVehiclesAssetMarkerClusterGroup, caravanCount, motorhomeCount, total) {
                if (DealerMarkerGroup == "Fail" || AllVehiclesAssetMarkerClusterGroup == "Fail") {
                    // We need a failure function within here.
                    window.alert("Failed to Load Data for Markers");
                    return;
                }
                // Move below section to next loading function i.e. Motorhomes.
                fleetAssetMap.addLayer(AllVehiclesAssetMarkerClusterGroup); // This should be added on final loading.
                // To Declare after all data is loaded.
                var baseLayers = { // This is the very first layer the actual Map we do not added it to the controls as we do not want users to toggle it off.
                };
                var overlayMaps = { // We can Add any layers we want into here and then toggle them on/off. i.e. Caravans and Motorhomes
                    "Vehicles": AllVehiclesAssetMarkerClusterGroup,
                    "Dealer Locations": DealerMarkerGroup,
                    "CCC Club Sites": PoiMarkerGroup_CCC_CS,
                    "CCC Certified Sites": PoiMarkerGroup_CCC_CSCS,
                    "CCC Independent Listed Sites": PoiMarkerGroup_CCC_ILS,
                    "CCC Forest Sites": PoiMarkerGroup_CCC_FS
                };
                L.control.layers(baseLayers, overlayMaps).addTo(fleetAssetMap).setPosition('topleft');
                fleetAssetMap.fitBounds(AllVehiclesAssetMarkerClusterGroup.getBounds());
                $("#caravanViewCount").text("  =  " + caravanCount + " / ");
                $("#motorhomeViewCount").text("  =  " + motorhomeCount + " : Total Vehicles - " + total);
                $("#fleetTotal").text("Total Assets - " + total);
            });
        });
    });
}

function InitializeMap(uniquePageNumber) {
    // initialise the Map
    //$("#mapid").attr("id", "mapid" + uniquePageNumber);
    theMap[uniquePageNumber] = L.map('mapid999').setView([51.505, -0.09], 3);

    //L.Icon.Default.imagePath = "/Scripts/Leaflet/"; // We must do this to find the image files.
    var osmUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
    var osmAttrib = '&copy; <a href="http://openstreetmap.org/copyright">OpenStreetMap</a>';
    var osm = L.tileLayer(osmUrl, { minZoom: 2, maxZoom: 18, attribution: osmAttrib });
    osm.addTo(theMap[uniquePageNumber]);
    L.control.scale().addTo(theMap[uniquePageNumber]);

    var southWest = L.latLng(-89.98155760646617, -180),
    northEast = L.latLng(89.99346179538875, 180);
    var bounds = L.latLngBounds(southWest, northEast);

    theMap[uniquePageNumber].setMaxBounds(bounds);
    theMap[uniquePageNumber].on('drag', function () {
        theMap[uniquePageNumber].panInsideBounds(bounds, { animate: false });
    });
    $("#mydatepicker").css("z-index", "2000");
    $("#mappingheader").css("z-index", "3000");
    return theMap[uniquePageNumber];
}

function DealerDetailsMap(Model, uniquePageNumber) {
    // This is for only showing a single Dealer on the map and loading of data is done via the Model from the view not using Ajax.
    var theMap = InitializeMap(uniquePageNumber);
    var dealerMarker = L.layerGroup().addTo(theMap);

    // We need to check if Lat and Long are valid numbers before we add any points.
    if (Model.Lat != null && Model.Long != null) {
        if (!isNaN(Model.Lat) && !isNaN(Model.Long)) {
            theMap.setView([Model.Lat, Model.Long], 6);
            var MarkerPopUpText = CreateDealerMarker(Model, uniquePageNumber);
            var Marker = L.marker([Model.Lat, Model.Long], { icon: redDealerIcon }).addTo(dealerMarker).bindPopup(MarkerPopUpText).openPopup();
        } else {
            theMap.setView([52.229412, 0.142036], 6);
        }
    } else {
        theMap.setView([52.229412, 0.142036], 6);
    }
}


function LoadPoiData(callback) {
    var url = AppUriTrackers + 'GetPoiList';
    var PoiMarkerGroup_CCC_ILS = new L.markerClusterGroup({ disableClusteringAtZoom: 10 }).on('click', GetPoiDetails);

    var PoiMarkerGroup_CCC_CS = new L.markerClusterGroup({ disableClusteringAtZoom: 10 }).on('click', GetPoiDetails);
    var PoiMarkerGroup_CCC_CSCS = new L.markerClusterGroup({ disableClusteringAtZoom: 10 }).on('click', GetPoiDetails);
    var PoiMarkerGroup_CCC_FS = new L.markerClusterGroup({ disableClusteringAtZoom: 10 }).on('click', GetPoiDetails);
    $.ajax({
        dataType: "json",
        url: url,
        headers: { 'Authorization': 'Basic ' + btoa(UDlogin + ':' + UDpassword + ':' + VDAssetID) },
        timeout: 10000 //6 second timeout  or maybe 30 secs if debugging
    })
            .done(function (data) {
                $.each(data, function (item) {
                    //var MarkerPopUpText = CreatePoiMarker(this);
                    // Check if the current dealer is the users selected service dealer.
                    if (this.PoiType == "CCC-ILS") {
                        var Marker = L.marker([this.Lat, this.Long], { icon: CCC_ILSIcon }).addTo(PoiMarkerGroup_CCC_ILS).bindPopup("Loading...");
                    } else if (this.PoiType == "CCC-CS") {
                        var Marker = L.marker([this.Lat, this.Long], { icon: CCC_CSIcon }).addTo(PoiMarkerGroup_CCC_CS).bindPopup("Loading...");
                    } else if (this.PoiType == "CCC-CSCS") {
                        var Marker = L.marker([this.Lat, this.Long], { icon: CCC_CSCSIcon }).addTo(PoiMarkerGroup_CCC_CSCS).bindPopup("Loading...");
                    } else if (this.PoiType == "CCC-FS") {
                        var Marker = L.marker([this.Lat, this.Long], { icon: CCC_FSIcon }).addTo(PoiMarkerGroup_CCC_FS).bindPopup("Loading...");
                    };
                    Marker.PoiID = this.PoiID;
                });
                callback(PoiMarkerGroup_CCC_ILS, PoiMarkerGroup_CCC_CS, PoiMarkerGroup_CCC_CSCS, PoiMarkerGroup_CCC_FS);
            })
        .fail(function (jqXHR, textStatus, err) {
            callback("Fail", "Fail", "Fail", "Fail");
            //window.alert("Failed to Load Dealer Markers");
        });
}

function GetPoiDetails(event) {
    var url = AppUriTrackers + 'GetPoiDetails/?id=' + event.layer.PoiID;
    $.ajax({
        dataType: "json",
        url: url,
        headers: { 'Authorization': 'Basic ' + btoa(UDlogin + ':' + UDpassword + ':' + VDAssetID) },
        timeout: 10000 //6 second timeout  or maybe 30 secs if debugging
    })
            .done(function (data) {
                var MarkerPopUpText = CreatePoiMarker(data);
                event.layer.bindPopup(MarkerPopUpText).openPopup();
            })
        .fail(function (jqXHR, textStatus, err) {
            window.alert("Failed to Load Poi Details");
        });
}

function CreatePoiMarker(Model) {
    var theAnnotation = '<div style="color: black; text-shadow:none;">' + Model.Name;
    if (Model.PoiType != "CCC-CSCS") {
        if ((Model.Place != "") && (Model.Place != null)) {
            theAnnotation = theAnnotation + '<br>' + Model.Place;
        }
        if ((Model.PostCode != "") && (Model.PostCode != null)) {
            theAnnotation = theAnnotation + '<br>' + Model.PostCode;
        }
        if ((Model.Phone != "") && (Model.Phone != null)) {
            theAnnotation = theAnnotation + '<br>' + Model.Phone;
        }
    } else {
        theAnnotation = theAnnotation + '<br> This is a certificated, member only site.'
    }
    theAnnotation = theAnnotation + '<br> Download the Camping and Caravanning Club Site Seeker App or visit the website for more details.' + '</div>';
    var siteTypes = "1,2,3,5";
    if (Model.PoiType == "CCC-ILS") {
        siteTypes = "5";
    }
    if (Model.PoiType == "CCC-FS") {
        siteTypes = "2";
    }
    if (Model.PoiType == "CCC-CS") {
        siteTypes = "1";
    }
    if (Model.PoiType == "CCC-CSCS") {
        siteTypes = "3";
    }

    var siteSeekerURL = "http://www.campingandcaravanningclub.co.uk/newsandevents/apps/";
    var CccURL = "http://www.campingandcaravanningclub.co.uk/siteseekersearch/aspx/search.aspx?radius=20&location=" + Model.Lat + "," + Model.Long + "&siteTypes=" + siteTypes;
    theAnnotation = theAnnotation + '<br>' + '<a style="color: blue; text-shadow:none;" href="' + siteSeekerURL + '"target="_blank">SiteSeeker App</a>';
    theAnnotation = theAnnotation + '<br>' + '<a style="color: blue; text-shadow:none;" href="' + CccURL + '"target="_blank">Camping and Caravanning Club WebSite</a>';

    return theAnnotation;
}


function LoadDealerData(id, uniquePageNumber, callback) {
    // id is the service dealer ID which will be sent to the view on certain pages if required.
    var url = AppUriTrackers + 'GetDealerList';
    var DealerMarkerGroup = L.featureGroup().on('click', GetDealerDetails);

    $.ajax({
        dataType: "json",
        url: url,
        headers: { 'Authorization': 'Basic ' + btoa(UDlogin + ':' + UDpassword + ':' + VDAssetID) },
        timeout: 10000 //6 second timeout  or maybe 30 secs if debugging
    })
            .done(function (data) {
                $.each(data, function (item) {
                    //var MarkerPopUpText = CreateDealerMarker(this);
                    // Check if the current dealer is the users selected service dealer.
                    if (this.DealerID == id) {
                        var Marker = L.marker([this.Lat, this.Long], { icon: redDealerIcon }).addTo(DealerMarkerGroup).bindPopup("Loading...");
                    } else {
                        var Marker = L.marker([this.Lat, this.Long], { icon: greenDealerIcon }).addTo(DealerMarkerGroup).bindPopup("Loading...");
                    };
                    Marker.DealerID = this.DealerID;
                    Marker.uniquePageNumber = uniquePageNumber;
                });
                callback(DealerMarkerGroup);
            })
        .fail(function (jqXHR, textStatus, err) {
            callback("Fail");
            //window.alert("Failed to Load Dealer Markers");
        });
}

function GetDealerDetails(event) {
    var url = AppUriTrackers + 'GetDealerDetails/?id=' + event.layer.DealerID;
    $.ajax({
        dataType: "json",
        url: url,
        headers: { 'Authorization': 'Basic ' + btoa(UDlogin + ':' + UDpassword + ':' + VDAssetID) },
        //data: data,  //we are not sending data, this is a different data to the one below
        timeout: 10000 //6 second timeout  or maybe 30 secs if debugging
    })
            .done(function (data) {
                var MarkerPopUpText = CreateDealerMarker(data, event.layer.uniquePageNumber);
                event.layer.bindPopup(MarkerPopUpText).openPopup();
            })
        .fail(function (jqXHR, textStatus, err) {
            window.alert("Failed to Load Dealer Details");
        });
}

function CreateDealerMarker(Model, uniquePageNumber) {
    var theAnnotation = '<div style="color: black; text-shadow:none;">' + Model.Name;
    if (Model.House_Number_or_Name != null) {
        theAnnotation = theAnnotation + '<br>' + Model.House_Number_or_Name;
    }
    if ((Model.Street_Address1 != "") && (Model.Street_Address1 != null)) {
        theAnnotation = theAnnotation + '<br>' + Model.Street_Address1;
    }
    if ((Model.Street_Address2 != "") && (Model.Street_Address2 != null)) {
        theAnnotation = theAnnotation + '<br>' + Model.Street_Address2;
    }
    if ((Model.Street_Address3 != "") && (Model.Street_Address3 != null)) {
        theAnnotation = theAnnotation + '<br>' + Model.Street_Address3;
    }
    if ((Model.Town_or_City != "") && (Model.Town_or_City != null)) {
        theAnnotation = theAnnotation + '<br>' + Model.Town_or_City;
    }
    if ((Model.County != "") && (Model.County != null)) {
        theAnnotation = theAnnotation + '<br>' + Model.County;
    }
    if ((Model.PostCode != "") && (Model.PostCode != null)) {
        theAnnotation = theAnnotation + '<br>' + Model.PostCode;
    }
    if ((Model.Country != "") && (Model.Country != null)) {
        theAnnotation = theAnnotation + '<br>' + Model.Country;
    }
    if ((Model.DealerWebSite != "") && (Model.DealerWebSite != null)) {
        theAnnotation = theAnnotation + '<br>' + 'www <a  href="' + Model.DealerWebSite + '"target="_blank"><span class="glyphicon glyphicon-globe" /> ' + Model.DealerWebSite + '</a>';
    }
    if ((Model.Phone1 != "") && (Model.Phone1 != null)) {
        theAnnotation = theAnnotation + '<br>' + 'Sales <a href="tel:' + Model.Phone1 + '"><span class="glyphicon glyphicon-phone" /> ' + Model.Phone1 + '</a>';
    }
    if ((Model.Phone2 != "") && (Model.Phone2 != null)) {
        theAnnotation = theAnnotation + '<br>' + 'Service <a href="tel:' + Model.Phone2 + '"><span class="glyphicon glyphicon-phone" /> ' + Model.Phone2 + '</a>';
    }
    if (uniquePageNumber == 999) { // Customer view
        if ((Model.Email1 != "") && (Model.Email1 != null)) {
            theAnnotation = theAnnotation + '<br>' + ' Sales <a href="mailto:' + Model.Email1 + '?Subject=Enquiry%20from%20Auto-Trail%20WebSite"><span class="glyphicon glyphicon-envelope" /> ' + Model.Email1 + '</a>';
        }
        if ((Model.Email2 != "") && (Model.Email2 != null)) {
            theAnnotation = theAnnotation + '<br>' + 'Service <a href="mailto:' + Model.Email2 + '?Subject=Enquiry%20from%20Auto-Trail%20WebSite"><span class="glyphicon glyphicon-envelope" /> ' + Model.Email2 + '</a>';
        } + '</div>';
        var controller = "'Dealers'";
    } else { // Everyone elses view shows links.
        if ((Model.Email1 != "") && (Model.Email1 != null)) {
            theAnnotation = theAnnotation + '<br>' + ' Sales <a href="mailto:' + Model.Email1 + '?Subject=Enquiry%20from%20Swift%20Command%20WebSite"><span class="glyphicon glyphicon-envelope" /> ' + Model.Email1 + '</a>';
        }
        if ((Model.Email2 != "") && (Model.Email2 != null)) {
            theAnnotation = theAnnotation + '<br>' + 'Service <a href="mailto:' + Model.Email2 + '?Subject=Enquiry%20from%20Swift%20Command%20WebSite"><span class="glyphicon glyphicon-envelope" /> ' + Model.Email2 + '</a>';
        };
        var controller = "'Dealers'";

        theAnnotation = theAnnotation + '<br>' + '<a style="color: white; margin-bottom:2px;" class="btn btn-xs btn-info" onclick="OpenDetails(' + controller + ', ' + Model.DealerID + ')" >See Dealer Details</a>' + '</div>';
    }

    var gURL = "https://www.google.co.uk/maps/place/";
    gURL = gURL + Model.Lat + "," + Model.Long + "/&#64;" + Model.Lat + "," + Model.Long + ",501m/data=!3m1!1e3!4m2!3m1!1s0x0:0x0";

    theAnnotation = theAnnotation + '<br>' + '<a style="color: blue; text-shadow:none;" href="' + gURL + '"target="_blank">Google Map View</a>';

    return theAnnotation;
}

function LoadSinglePointData(AssetID, uniquePageNumber, callback) {
    var url = AppUriTrackers + 'GetLastDataVehiclePoint';
    VehiclePoints[uniquePageNumber] = new L.featureGroup().on('click', GetVehicleDetails);
    var Marker;
    $.ajax({
        dataType: "json",
        url: url,
        headers: { 'Authorization': 'Basic ' + btoa(UDlogin + ':' + UDpassword + ':' + AssetID) },
        timeout: 12000 //12 second timeout
    })
            .done(function (data) {
                if (data.displayPoint == "Yes") {
                    data.lastData.Lat = data.lastData.Lat / 1000000;
                    data.lastData.Long = data.lastData.Long / 1000000;
                    if (data.vehicleType == "Caravan") {
                        if (data.pointType == "Blue") { // Blue  Caravan Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: blueCaravanIcon }).bindPopup(data.Vehicle.Van_Serial_Number + " Loading...");
                        } else if (data.pointType == "Red") { // Red Caravan Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: redCaravanIcon }).bindPopup(data.Vehicle.Van_Serial_Number + " Loading...");
                        } else { // Orange Caravan Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: orangeCaravanIcon }).bindPopup(data.Vehicle.Van_Serial_Number + " Loading...");
                        }
                    } else if (data.vehicleType == "Motorhome") {
                        if (data.pointType == "Blue") { // Blue Motorhome Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: blueMotorHomeIcon }).bindPopup(data.Vehicle.Van_Serial_Number + " Loading...");
                        } else if (data.pointType == "Red") { // Red Motorhome Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: redMotorHomeIcon }).bindPopup(data.Vehicle.Van_Serial_Number + " Loading...");
                        } else { // Orange Motorhome Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: orangeMotorHomeIcon }).bindPopup(data.Vehicle.Van_Serial_Number + " Loading...");
                        }
                    }
                    Marker.VehicleSerialNumber = data.Vehicle.Van_Serial_Number;
                    Marker.uniquePageNumber = uniquePageNumber;
                    // Below code to be run in final function.

                    VehiclePoints[uniquePageNumber].addLayer(Marker);
                    callback(VehiclePoints[uniquePageNumber]);
                    return;
                } else { // Do not Display Point.
                    callback("Null");
                }
            })
        .fail(function (jqXHR, textStatus, err) {
            callback("Fail");
            //window.alert("Failed to Load Motorhome Markers");
        });
}

function LoadSingleAssetData(AssetID, uniquePageNumber, callback) {
    var url = AppUriTrackers + 'GetLastDataAssetPoint/?AssetID=' + AssetID;
    AssetPoints[uniquePageNumber] = new L.featureGroup().on('click', GetAssetDetails);
    var Marker;
    $.ajax({
        dataType: "json",
        url: url,
        timeout: 12000 //12 second timeout
    })
            .done(function (data) {
                if (data.displayPoint == "Yes") {
                    data.lastData.Lat = data.lastData.Lat / 1000000;
                    data.lastData.Long = data.lastData.Long / 1000000;
                    if (data.vehicleType == "Caravan") {
                        if (data.pointType == "Blue") { // Blue  Caravan Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: blueCaravanIcon }).bindPopup(data.Vehicle.Van_Serial_Number + " Loading...");
                        } else if (data.pointType == "Red") { // Red Caravan Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: redCaravanIcon }).bindPopup(data.Vehicle.Van_Serial_Number + " Loading...");
                        } else { // Orange Caravan Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: orangeCaravanIcon }).bindPopup(data.Vehicle.Van_Serial_Number + " Loading...");
                        }
                    } else if (data.vehicleType == "Motorhome") {
                        if (data.pointType == "Blue") { // Blue Motorhome Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: blueMotorHomeIcon }).bindPopup(data.Vehicle.Van_Serial_Number + " Loading...");
                        } else if (data.pointType == "Red") { // Red Motorhome Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: redMotorHomeIcon }).bindPopup(data.Vehicle.Van_Serial_Number + " Loading...");
                        } else { // Orange Motorhome Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: orangeMotorHomeIcon }).bindPopup(data.Vehicle.Van_Serial_Number + " Loading...");
                        }
                    } else {
                        if (data.pointType == "Blue") { // Blue Car Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: blueCarIcon }).bindPopup(data.lastData.AssetID + " Loading...");
                        } else if (data.pointType == "Red") { // Red Car Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: redCarIcon }).bindPopup(data.lastData.AssetID + " Loading...");
                        } else { // Orange Car Point
                            Marker = L.marker([data.lastData.Lat, data.lastData.Long], { icon: orangeCarIcon }).bindPopup(data.lastData.AssetID + " Loading...");
                        }
                    }

                    Marker.AssetID = data.lastData.AssetID;
                    // Below code to be run in final function.

                    AssetPoints[uniquePageNumber].addLayer(Marker);
                    callback(AssetPoints[uniquePageNumber]);
                    return;
                } else { // Do not Display Point.
                    callback("Null");
                }
            })
        .fail(function (jqXHR, textStatus, err) {
            callback("Fail");
            //window.alert("Failed to Load Motorhome Markers");
        });
}

function LoadHistoricPointData(AssetID, uniquePageNumber, selectedDay, callback) {
    var url = AppUriTrackers + 'GetHistoricPoints';
    VehiclePoints[uniquePageNumber] = new L.markerClusterGroup({ disableClusteringAtZoom: 16 });
    var markerlist = [];
    $.ajax({
        data: {
            SelectedDay: selectedDay
        },
        dataType: "json",
        url: url,
        headers: { 'Authorization': 'Basic ' + btoa(UDlogin + ':' + UDpassword + ':' + AssetID) },
        timeout: 12000 //12 second timeout
    })
           .done(function (data) {
               var total = (data).length;
               if (total == 0) {
                   // No data found for selected day.
                   callback("NoData");
                   return;
               }
               $.each(data, function (item) {
                   if (this.displayPoint == "Yes") {
                       this.Lat = this.Lat / 1000000;
                       this.Long = this.Long / 1000000;
                       if (this.vehicleType == "Caravan") {
                           if (this.pointType == "Blue") { // Blue  Caravan Point
                               Marker = L.marker([this.Lat, this.Long], { icon: blueCaravanIcon }).bindPopup(this.Van_Serial_Number + " Loading...");
                           } else if (this.pointType == "Red") { // Red Caravan Point
                               Marker = L.marker([this.Lat, this.Long], { icon: redCaravanIcon }).bindPopup(this.Van_Serial_Number + " Loading...");
                           } else { // Orange Caravan Point
                               Marker = L.marker([this.Lat, this.Long], { icon: orangeCaravanIcon }).bindPopup(this.Van_Serial_Number + " Loading...");
                           }
                       } else if (this.vehicleType == "Motorhome") {
                           if (this.pointType == "Blue") { // Blue Motorhome Point
                               Marker = L.marker([this.Lat, this.Long], { icon: blueMotorHomeIcon }).bindPopup(this.Van_Serial_Number + " Loading...");
                           } else if (this.pointType == "Red") { // Red Motorhome Point
                               Marker = L.marker([this.Lat, this.Long], { icon: redMotorHomeIcon }).bindPopup(this.Van_Serial_Number + " Loading...");
                           } else { // Orange Motorhome Point
                               Marker = L.marker([this.Lat, this.Long], { icon: orangeMotorHomeIcon }).bindPopup(this.Van_Serial_Number + " Loading...");
                           }
                       } else {
                           if (this.pointType == "Blue") { // Blue Car Point
                               Marker = L.marker([this.Lat, this.Long], { icon: blueCarIcon }).bindPopup(this.AssetID + " Loading...");
                           } else if (this.pointType == "Red") { // Red Car Point
                               Marker = L.marker([this.Lat, this.Long], { icon: redCarIcon }).bindPopup(this.AssetID + " Loading...");
                           } else { // Orange Car Point
                               Marker = L.marker([this.Lat, this.Long], { icon: orangeCarIcon }).bindPopup(this.AssetID + " Loading...");
                           }
                       }

                       Marker.VehicleSerialNumber = this.VehicleSerialNumber;
                       var MarkerPopUpText = CreateVehicleMarker(this, "NonApi", uniquePageNumber);
                       Marker.bindPopup(MarkerPopUpText);
                       markerlist.push(Marker);
                       Marker.on('click', function (e) {
                           openPopupNo[uniquePageNumber] = markersArray[uniquePageNumber].indexOf(Marker);
                           locationNo[uniquePageNumber] = openPopupNo[uniquePageNumber] + 1;
                           $("#MultiPointInfo" + uniquePageNumber).text("Location " + locationNo[uniquePageNumber] + " of " + markersArray[uniquePageNumber].length);
                       });
                   } else {
                       // Do not Display Point.
                       // Point was flagged not to display
                   }

               });
               // Below code to be run in final function.
               // Requires new check to see if array actually contains any data (if not we need new callback for null.
               if (markerlist == undefined || markerlist.length == 0) {
                   // None of the points were allowed to be displayed.
                   callback("Null");
                   return;
               } else {
                   markersArray[uniquePageNumber] = markerlist.slice(0);
                   VehiclePoints[uniquePageNumber].addLayers(markerlist);
                   callback(VehiclePoints[uniquePageNumber], total);
                   return;
               }
           })
        .fail(function (jqXHR, textStatus, err) {
            callback("Fail");
            //window.alert("Failed to Load Motorhome Markers");
        });
}

function LoadHistoricAssetPointData(AssetID, uniquePageNumber, selectedDay, callback) {
    var url = AppUriTrackers + 'GetHistoricPoints';
    AssetPoints[uniquePageNumber] = new L.markerClusterGroup({ disableClusteringAtZoom: 16 });
    var markerlist = [];
    $.ajax({
        data: {
            AssetID: AssetID,
            SelectedDay: selectedDay
        },
        dataType: "json",
        url: url,
        timeout: 12000 //12 second timeout
    })
           .done(function (data) {
               var total = (data).length;
               if (total == 0) {
                   // No data found for selected day.
                   callback("NoData");
                   return;
               }
               $.each(data, function (item) {
                   if (this.displayPoint == "Yes") {
                       this.Lat = this.Lat / 1000000;
                       this.Long = this.Long / 1000000;
                       if (this.vehicleType == "Caravan") {
                           if (this.pointType == "Blue") { // Blue  Caravan Point
                               Marker = L.marker([this.Lat, this.Long], { icon: blueCaravanIcon }).bindPopup(this.Van_Serial_Number + " Loading...");
                           } else if (this.pointType == "Red") { // Red Caravan Point
                               Marker = L.marker([this.Lat, this.Long], { icon: redCaravanIcon }).bindPopup(this.Van_Serial_Number + " Loading...");
                           } else { // Orange Caravan Point
                               Marker = L.marker([this.Lat, this.Long], { icon: orangeCaravanIcon }).bindPopup(this.Van_Serial_Number + " Loading...");
                           }
                       } else if (this.vehicleType == "Motorhome") {
                           if (this.pointType == "Blue") { // Blue Motorhome Point
                               Marker = L.marker([this.Lat, this.Long], { icon: blueMotorHomeIcon }).bindPopup(this.Van_Serial_Number + " Loading...");
                           } else if (this.pointType == "Red") { // Red Motorhome Point
                               Marker = L.marker([this.Lat, this.Long], { icon: redMotorHomeIcon }).bindPopup(this.Van_Serial_Number + " Loading...");
                           } else { // Orange Motorhome Point
                               Marker = L.marker([this.Lat, this.Long], { icon: orangeMotorHomeIcon }).bindPopup(this.Van_Serial_Number + " Loading...");
                           }
                       } else {
                           if (this.pointType == "Blue") { // Blue Car Point
                               Marker = L.marker([this.Lat, this.Long], { icon: blueCarIcon }).bindPopup(this.AssetID + " Loading...");
                           } else if (this.pointType == "Red") { // Red Car Point
                               Marker = L.marker([this.Lat, this.Long], { icon: redCarIcon }).bindPopup(this.AssetID + " Loading...");
                           } else { // Orange Car Point
                               Marker = L.marker([this.Lat, this.Long], { icon: orangeCarIcon }).bindPopup(this.AssetID + " Loading...");
                           }
                       }
                       Marker.AssetID = this.AssetID;
                       var MarkerPopUpText = CreateAssetMarker(this, "NonApi");
                       Marker.bindPopup(MarkerPopUpText);
                       markerlist.push(Marker)
                       Marker.on('click', function (e) {
                           openPopupNo[uniquePageNumber] = markersArray[uniquePageNumber].indexOf(Marker);
                           locationNo[uniquePageNumber] = openPopupNo[uniquePageNumber] + 1;
                           $("#MultiPointInfo" + uniquePageNumber).text("Location " + locationNo[uniquePageNumber] + " of " + markersArray[uniquePageNumber].length);
                       });
                   } else {
                       // Do not Display Point.
                       // Point was flagged not to display
                   }
               });
               // Below code to be run in final function.
               // Requires new check to see if array actually contains any data (if not we need new callback for null.
               if (markerlist == undefined || markerlist.length == 0) {
                   // None of the points were allowed to be displayed.
                   callback("Null");
                   return;
               } else {
                   markersArray[uniquePageNumber] = markerlist.slice(0);
                   AssetPoints[uniquePageNumber].addLayers(markerlist);
                   callback(AssetPoints[uniquePageNumber], total);
                   return;
               }
           })
        .fail(function (jqXHR, textStatus, err) {
            callback("Fail");
            //window.alert("Failed to Load Motorhome Markers");
        });
}

function LoadFleetData(callback) {
    var url = AppUriTrackers + 'FleetVehicleList/';
    var markerlist = [];
    var caravanCount = 0;
    var motorhomeCount = 0;
    var AllVehiclesMarkerClusterGroup = new L.markerClusterGroup({ disableClusteringAtZoom: 16 }).on("click", GetVehicleDetails);

    $.ajax({
        dataType: "json",
        url: url,
        timeout: 12000 //12 second timeout
    })
            .done(function (data) {
                var total = (data).length;
                $.each(data, function (item) {
                    this.Lat = this.Lat / 1000000;
                    this.Long = this.Long / 1000000;
                    if (this.VehicleSerialNumber.length > 7) {
                        var Marker = L.marker([this.Lat, this.Long], { icon: blueCaravanIcon }).bindPopup(this.VehicleSerialNumber + " Loading...");
                        caravanCount++;
                    } else {
                        var Marker = L.marker([this.Lat, this.Long], { icon: blueMotorHomeIcon }).bindPopup(this.VehicleSerialNumber + " Loading...");
                        motorhomeCount++;
                    }
                    Marker.VehicleSerialNumber = this.VehicleSerialNumber;
                    markerlist.push(Marker)
                });
                // Below code to be run in final function.
                AllVehiclesMarkerClusterGroup.addLayers(markerlist);
                callback(AllVehiclesMarkerClusterGroup, caravanCount, motorhomeCount, total);
            })
        .fail(function (jqXHR, textStatus, err) {
            callback("Fail");
            //window.alert("Failed to Load Motorhome Markers");
        });
}

function LoadFleetAssetData(callback) {
    var url = AppUriTrackers + 'FleetAssetList/';
    var markerlist = [];
    var caravanCount = 0;
    var motorhomeCount = 0;
    var AllVehiclesAssetMarkerClusterGroup = new L.markerClusterGroup({ disableClusteringAtZoom: 13 }).on("click", GetAssetDetails);

    $.ajax({
        dataType: "json",
        url: url,
        timeout: 12000 //12 second timeout
    })
            .done(function (data) {
                var total = (data).length;
                $.each(data, function (item) {
                    this.Lat = this.Lat / 1000000;
                    this.Long = this.Long / 1000000;
                    if (this.VehicleSerialNumber != "Unit not on Van Register") {
                        if (this.VehicleSerialNumber.length > 7) {
                            var Marker = L.marker([this.Lat, this.Long], { icon: blueCaravanIcon }).bindPopup(this.VehicleSerialNumber + " Loading...");
                            caravanCount++;
                        } else {
                            var Marker = L.marker([this.Lat, this.Long], { icon: blueMotorHomeIcon }).bindPopup(this.VehicleSerialNumber + " Loading...");
                            motorhomeCount++;
                        }
                    } else {
                        Marker = L.marker([this.Lat, this.Long], { icon: blueCarIcon }).bindPopup(this.AssetID + " Loading...");
                    }
                    Marker.AssetID = this.AssetID;
                    markerlist.push(Marker)
                });
                // Below code to be run in final function.
                AllVehiclesAssetMarkerClusterGroup.addLayers(markerlist);
                callback(AllVehiclesAssetMarkerClusterGroup, caravanCount, motorhomeCount, total);
            })
        .fail(function (jqXHR, textStatus, err) {
            callback("Fail");
            //window.alert("Failed to Load Motorhome Markers");
        });
}

function GetVehicleDetails(event) {
    var url = AppUriTrackers + 'GetVehicleDetails/?VehicleSerialNumber=' + event.layer.VehicleSerialNumber;
    $.ajax({
        dataType: "json",
        url: url,
        headers: { 'Authorization': 'Basic ' + btoa(UDlogin + ':' + UDpassword + ':' + VDAssetID) },
        //data: data,  //we are not sending data, this is a different data to the one below
        timeout: 10000 //6 second timeout  or maybe 30 secs if debugging
    })
            .done(function (data) {
                var MarkerPopUpText = CreateVehicleMarker(data, "ApiCall", event.layer.uniquePageNumber);
                event.layer.bindPopup(MarkerPopUpText);
            })
        .fail(function (jqXHR, textStatus, err) {
            window.alert("Failed to Load Vehicle Details");
        });
}

function CreateVehicleMarker(Model, MapType, uniquePageNumber) {

    var dtRaw = Model.FixTime;
    var dtNew = dtRaw.replace(" ", "T");

    // Calculate How old in days the current point is to decide if vehicle point is displayed on the map.
    var timeNow = new Date();
    var dt = new Date(dtNew);
    var timeDiff = Math.abs(dt.getTime() - timeNow.getTime());
    var diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24));

    // Convert Time and Date to correct Format for displaying.
    var dtMins = dt.getMinutes();
    if (dtMins < 10) { dtMins = "0" + dtMins; }
    var dtHours = dt.getHours();
    if (dtHours < 10) { dtHours = "0" + dtHours; }
    var dtDOM = dt.getDate();
    if (dtDOM < 10) { dtDOM = "0" + dtDOM; }
    var dtYear = dt.getFullYear();
    var dtMon = dt.getMonth() + 1;  // Cttime month starts at 0
    if (dtMon < 10) { dtMon = "0" + dtMon; }

    var theAnnotation = '<div style="color: black; text-shadow:none;">' + Model.VehicleSerialNumber
                + '<br>' + dtHours + ":" + dtMins + ' / ' + dtDOM + "-" + dtMon + "-" + dtYear
                + '<br>' + 'Leisure Bat: ' + Model.LeisureVoltage + 'V'
                + '<br>' + 'Alarm Status : ' + Model.SargentAlarmArmed
                + '<br>' + 'Alarm Triggered : ' + Model.SargentAlarmTriggered ;

    var controller = "'Vans__'";
    if (uniquePageNumber != 999) { // It is not a customer Page so we show the extra links.
        theAnnotation = theAnnotation + '<br>' + '<a style="color: white; margin-bottom:2px;" class="btn btn-xs btn-info" onclick="OpenDetails(' + controller + ', ' + Model.AssetID + ')" >See Vehicle Details</a>' + '</div>';
    } else
    {
        theAnnotation = theAnnotation + '</div>';
    }

    var gURL = "https://www.google.co.uk/maps/place/";
    if (MapType == "ApiCall") {
        var vLat = Model.Lat / 1000000;
        var vLong = Model.Long / 1000000;
    } else {
        var vLat = Model.Lat;
        var vLong = Model.Long;
    }
    gURL = gURL + vLat + "," + vLong + "/@" + vLat + "," + vLong + ",501m/data=!3m1!1e3!4m2!3m1!1s0x0:0x0";
    theAnnotation = theAnnotation + '<br>' + '<a style="color: blue; text-shadow:none;" href="' + gURL + '"target="_blank">Google Map View</a>';

    return theAnnotation
}

function GetAssetDetails(event) {
    var url = AppUriTrackers + 'GetAssetDetails/?AssetID=' + event.layer.AssetID;
    $.ajax({
        dataType: "json",
        url: url,
        //data: data,  //we are not sending data, this is a different data to the one below
        timeout: 10000 //6 second timeout  or maybe 30 secs if debugging
    })
            .done(function (data) {
                var MarkerPopUpText = CreateAssetMarker(data, "ApiCall");
                event.layer.bindPopup(MarkerPopUpText);
            })
        .fail(function (jqXHR, textStatus, err) {
            window.alert("Failed to Load Asset Details");
        });
}

function CreateAssetMarker(Model, MapType) {
    var dtRaw = Model.FixTime;
    var dtNew = dtRaw.replace(" ", "T");

    // Calculate How old in days the current point is to decide if vehicle point is displayed on the map.
    var timeNow = new Date();
    var dt = new Date(dtNew);
    var timeDiff = Math.abs(dt.getTime() - timeNow.getTime());
    var diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24));

    // Convert Time and Date to correct Format for displaying.
    var dtMins = dt.getMinutes();
    if (dtMins < 10) { dtMins = "0" + dtMins; }
    var dtHours = dt.getHours();
    if (dtHours < 10) { dtHours = "0" + dtHours; }
    var dtDOM = dt.getDate();
    if (dtDOM < 10) { dtDOM = "0" + dtDOM; }
    var dtYear = dt.getFullYear();
    var dtMon = dt.getMonth() + 1;  // Cttime month starts at 0
    if (dtMon < 10) { dtMon = "0" + dtMon; }

    if (Model.VehicleSerialNumber != "Unit not on Van Register") {
        var theAnnotation = Model.VehicleSerialNumber
                    + '<br>' + dtHours + ":" + dtMins + ' / ' + dtDOM + "-" + dtMon + "-" + dtYear
                    + '<br>' + 'Leisure Bat: ' + Model.LeisureVoltage + 'V'
                    + '<br>' + 'Alarm Status : ' + Model.SargentAlarmArmed
                    + '<br>' + 'Alarm Triggered : ' + Model.SargentAlarmTriggered;

        var controller = "'Vans__'";
        theAnnotation = theAnnotation + '<br>' + '<a style="color: white; margin-bottom:2px;" class="btn btn-xs btn-info" onclick="OpenDetails(' + controller + ', ' + Model.AssetID + ')" >See Vehicle Details</a>';
        controller = "'Assets'";
        theAnnotation = theAnnotation + '<br>' + '<a style="color: white; margin-bottom:2px;" class="btn btn-xs btn-info" onclick="OpenDetails(' + controller + ', ' + Model.AssetID + ')" >See Asset Details</a>';
    } else {
        var theAnnotation = Model.AssetID
                    + '<br>' + dtHours + ":" + dtMins + ' / ' + dtDOM + "-" + dtMon + "-" + dtYear
                    + '<br>' + 'Leisure Bat: ' + Model.LeisureVoltage + 'V'
                    + '<br>' + 'Alarm Status : ' + Model.SargentAlarmArmed
                    + '<br>' + 'Alarm Triggered : ' + Model.SargentAlarmTriggered;

        var controller = "'Assets'";
        theAnnotation = theAnnotation + '<br>' + '<a style="color: white; margin-bottom:2px;" class="btn btn-xs btn-info" onclick="OpenDetails(' + controller + ', ' + Model.AssetID + ')" >See Asset Details</a>';
    }


    var gURL = "https://www.google.co.uk/maps/place/";
    if (MapType == "ApiCall") {
        var vLat = Model.Lat / 1000000;
        var vLong = Model.Long / 1000000;
    } else {
        var vLat = Model.Lat;
        var vLong = Model.Long;
    }
    gURL = gURL + vLat + "," + vLong + "/@" + vLat + "," + vLong + ",501m/data=!3m1!1e3!4m2!3m1!1s0x0:0x0";
    theAnnotation = theAnnotation + '<br>' + '<a style="color: white;" class="btn btn-xs btn-info" href="' + gURL + '"target="_blank">Google Map View</a>';

    return theAnnotation
}

function MapButtons(uniquePageNumber) {
    var BtnFirst = L.easyButton('<<', function () {
        try {
            title: 'Select First Point'
            markersArray[uniquePageNumber][openPopupNo[uniquePageNumber]].closePopup();
            //markersArray[openPopupNo].closePopup();
            openPopupNo[uniquePageNumber] = 0;
            var currentZoom = theMap[uniquePageNumber].getZoom();
            if (currentZoom < 16) {
                var currentMarkerLatLng = markersArray[uniquePageNumber][openPopupNo[uniquePageNumber]]._latlng;
                theMap[uniquePageNumber].setView(currentMarkerLatLng, 16);

                // Please note this is due re-write as some times it is not quick enough and popup will try to open before map is in position. Requires more thought or delay implementing on code immediately after this i.e. for openPopup(); test with introducing 50/100ms delay.
            };
            markersArray[uniquePageNumber][openPopupNo[uniquePageNumber]].openPopup();
            locationNo[uniquePageNumber] = openPopupNo[uniquePageNumber] + 1;
            $("#MultiPointInfo" + uniquePageNumber).text("Location " + locationNo[uniquePageNumber] + " of " + markersArray[uniquePageNumber].length);
            //gallGoogleURLmrk(markersArray[openPopupNo]);
        }
        catch (error) {
            // do nothing
        }
    });


    var BtnLeft = L.easyButton('<', function () {
        try {
            markersArray[uniquePageNumber][openPopupNo[uniquePageNumber]].closePopup();
            openPopupNo[uniquePageNumber]--;
            if (openPopupNo[uniquePageNumber] < 0) { openPopupNo[uniquePageNumber] = 0; }
            var currentZoom = theMap[uniquePageNumber].getZoom();
            if (currentZoom < 16) {
                var currentMarkerLatLng = markersArray[uniquePageNumber][openPopupNo[uniquePageNumber]]._latlng;
                theMap.setView(currentMarkerLatLng, 16);
            };
            markersArray[uniquePageNumber][openPopupNo[uniquePageNumber]].openPopup();
            locationNo[uniquePageNumber] = openPopupNo[uniquePageNumber] + 1;
            $("#MultiPointInfo" + uniquePageNumber).text("Location " + locationNo[uniquePageNumber] + " of " + markersArray[uniquePageNumber].length);
        }
        catch (error) {
            // do nothing
        }
    });

    var BtnRight = L.easyButton('>', function () {
        try {
            markersArray[uniquePageNumber][openPopupNo[uniquePageNumber]].closePopup();
            openPopupNo[uniquePageNumber]++;
            if (openPopupNo[uniquePageNumber] >= markersArray[uniquePageNumber].length) { openPopupNo[uniquePageNumber] = markersArray[uniquePageNumber].length - 1; }
            var currentZoom = theMap[uniquePageNumber].getZoom();
            if (currentZoom < 16) {
                var currentMarkerLatLng = markersArray[uniquePageNumber][openPopupNo[uniquePageNumber]]._latlng;
                theMap.setView(currentMarkerLatLng, 16);
            };
            markersArray[uniquePageNumber][openPopupNo[uniquePageNumber]].openPopup();
            locationNo[uniquePageNumber] = openPopupNo[uniquePageNumber] + 1;
            $("#MultiPointInfo" + uniquePageNumber).text("Location " + locationNo[uniquePageNumber] + " of " + markersArray[uniquePageNumber].length);
        }
        catch (error) {
            // do nothing
        }
    });

    var BtnLast = L.easyButton('>>', function () {
        try {
            markersArray[uniquePageNumber][openPopupNo[uniquePageNumber]].closePopup();
            openPopupNo[uniquePageNumber] = markersArray[uniquePageNumber].length - 1;
            var currentZoom = theMap[uniquePageNumber].getZoom();
            if (currentZoom < 16) {
                var currentMarkerLatLng = markersArray[uniquePageNumber][openPopupNo[uniquePageNumber]]._latlng;
                theMap.setView(currentMarkerLatLng, 16);
            };
            markersArray[uniquePageNumber][openPopupNo[uniquePageNumber]].openPopup();
            locationNo[uniquePageNumber] = openPopupNo[uniquePageNumber] + 1;
            $("#MultiPointInfo" + uniquePageNumber).text("Location " + locationNo[uniquePageNumber] + " of " + markersArray[uniquePageNumber].length);
        }
        catch (error) {
            // do nothing
        }
    });


    MapBtns[uniquePageNumber] = L.easyBar([BtnFirst, BtnLeft, BtnRight, BtnLast]);
    MapBtns[uniquePageNumber].addTo(theMap[uniquePageNumber]);

}

