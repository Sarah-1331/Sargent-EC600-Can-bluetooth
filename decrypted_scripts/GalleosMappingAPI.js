//"use strict";

    var map;
    var osm;
    var marker;
    var markers;
    var data;
    var noPositions = 3;
    var currentPosNo = 0;
    var markersArray = [];
    var openPopupNo = new Number(0);
    var currentLat;
    var currentLng;
    var googleURL;


// Create Motorhome Icon Group
var MotorhomeIcon = L.Icon.extend({
    options: {
        shadowUrl: 'scripts/leaflet-0.7.2/images/marker-shadow.png',
        iconSize: [30.75, 15.75],  // original size is 41 x 21 scaled down to 3/4 of the size.
        shadowSize: [25, 32],
        shadowAnchor: [12, 21],
        popupAnchor: [0, -5]
    }
});

// Create Caravan Icon Group
var CaravanIcon = L.Icon.extend({
    options: {
        shadowUrl: 'scripts/leaflet-0.7.2/images/marker-shadow.png',
        iconSize: [24.75, 15.75],  // original size is 33 x 21 scaled down to 3/4 of the size.
        shadowSize: [25, 32],
        shadowAnchor: [12, 21],
        popupAnchor: [0, -5]
    }
});

var DealerIcon = L.Icon.extend({
    options: {
        shadowUrl: 'scripts/leaflet-0.7.2/images/marker-shadow.png',
        iconSize: [15, 24.5],  // original size is 33 x 21 scaled down to 3/4 of the size.
        shadowSize: [12.5, 32],
        shadowAnchor: [0, 19],
        popupAnchor: [0, -7]
    }
});

var TestIcon = L.Icon.extend({
    options: {
        shadowUrl: 'scripts/leaflet-0.7.2/images/marker-shadow.png',
        iconSize: [30.75, 15.75],  // original size is 41 x 21 scaled down to 3/4 of the size.
        shadowSize: [25, 32],
        shadowAnchor: [12, 21],
        popupAnchor: [0, -5]
    }
});

// Assign Motorhome Icon Names to Pictures
var blueMotorHomeIcon = new MotorhomeIcon({ iconUrl: 'scripts/leaflet-0.7.2/images/mh-blue-marker-icon.png' });
var redMotorHomeIcon = new MotorhomeIcon({ iconUrl: 'scripts/leaflet-0.7.2/images/mh-red-marker-icon.png' });
var greenMotorHomeIcon = new MotorhomeIcon({ iconUrl: 'scripts/leaflet-0.7.2/images/mh-green-marker-icon.png' });

// Assign Caravan Icon Names to Pictures
var blueCaravanIcon = new CaravanIcon({ iconUrl: 'scripts/leaflet-0.7.2/images/ca-blue-marker-icon.png' });
var redCaravanIcon = new CaravanIcon({ iconUrl: 'scripts/leaflet-0.7.2/images/ca-red-marker-icon.png' });
var greenCaravanIcon = new CaravanIcon({ iconUrl: 'scripts/leaflet-0.7.2/images/ca-green-marker-icon.png' });

// Asign Dealer Icon Names to Pictures
var blueDealerIcon = new DealerIcon({ iconUrl: 'scripts/leaflet-0.7.2/images/dealer-blue-marker-icon.png' });
var greenDealerIcon = new DealerIcon({ iconUrl: 'scripts/leaflet-0.7.2/images/dealer-green-marker-icon.png' });

// Assign Caravan Icon Names to Pictures
var blueTestIcon = new TestIcon({ iconUrl: 'scripts/leaflet-0.7.2/images/test-blue-marker-icon.png' });
var redTestIcon = new TestIcon({ iconUrl: 'scripts/leaflet-0.7.2/images/test-red-marker-icon.png' });
var greenTestIcon = new TestIcon({ iconUrl: 'scripts/leaflet-0.7.2/images/test-green-marker-icon.png' });

function galInitMap() {
    $(document).ready(function () {
        var latlng = L.latLng(54.530197, -1.069904); //guisborough
        var osmUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
        var osmAttrib = '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a> contributors';
        osm = L.tileLayer(osmUrl, { maxZoom: 18, attribution: osmAttrib });
    });
}

function galGoogleURL(vLat, vLong) {
    var gURL = "https://www.google.co.uk/maps/place/";
    gURL = gURL + vLat + "," + vLong + "/@" + vLat + "," + vLong + ",501m/data=!3m1!1e3!4m2!3m1!1s0x0:0x0";
    $("#galGURL").attr("href", gURL);
}

function gallGoogleURLmrk(marker) {
    var ltlg = marker.getLatLng();
    
    var lt = ltlg.lat;
    var lg = ltlg.lng;
    galGoogleURL(lt, lg);
}

function galSinglePointMapText(vLat, vLong, theText, timeToFix, SerialNo) {
    $(document).ready(function () {
        var latlng = L.latLng(vLat, vLong);
        markersArray = [];

        if (map == null) {
            map = L.map('map').setView(latlng, 15).addLayer(osm);
        }

        else {
            if (map.hasLayer(marker)) {
                map.removeLayer(marker);
            }
            if (map.hasLayer(markers)) {
                map.removeLayer(markers);
            }
            map.removeLayer(osm);
            map.setView(latlng, 15).addLayer(osm);
        }

        //marker = L.marker(latlng).bindPopup(fixtime);

        //create the marker group
        markers = new L.featureGroup();
        var pointChecker = timeToFix;
        var firstChar = SerialNo.charAt(0);
        if (pointChecker != 255) {
            if (firstChar == 'S') {
                var marker = L.marker(latlng, { icon: blueCaravanIcon }).bindPopup(theText);
            }
            else if (firstChar == 'M') {
                var marker = L.marker(latlng, { icon: blueMotorHomeIcon }).bindPopup(theText);
            }
        else {
                var marker = L.marker(latlng, { icon: blueTestIcon }).bindPopup(theText);
        }
        } else {
            if (firstChar == 'S') {
                var marker = L.marker(latlng, { icon: redCaravanIcon }).bindPopup(theText);
            }
            else if (firstChar == 'M') {
                var marker = L.marker(latlng, { icon: redMotorHomeIcon }).bindPopup(theText);
            }
            else {
                var marker = L.marker(latlng, { icon: redTestIcon }).bindPopup(theText);
            }
        }

        markers.addLayer(marker);
        //marker = L.marker(latlng);
        //marker.options.title = 'Time of fix \r\n' + fixtime;
        map.addLayer(markers);
        // marker.addTo(map);
    });
}

function galMultiPointMapSargent(theData) {
    var latlng2 = L.latLng(54.530197, -1.069904); //guisborough
    if (map == null) {
        map = L.map('map').setView(latlng2, 15).addLayer(osm);
    }/*
    else {
        if (map.hasLayer(markers)) {
            map.removeLayer(markers);
        }
        if (map.hasLayer(marker)) {
            map.removeLayer(marker);
        }
        map.removeLayer(osm);
        map.setView(latlng2, 15).addLayer(osm);
    }*/


    //create the marker group
    markers = new L.featureGroup();
    var someData = false;
    noPositions = 0;
    markersArray = [];

    $.each(theData, function (item) {
        //dt = new Date(this.FixTime);

        var dtRaw = this.FixTime;
        var dtNew = dtRaw.replace(" ", "T");
        var dt = new Date(dtNew);
        var dtMins = dt.getMinutes();
        if (dtMins < 10) { dtMins = "0" + dtMins; }
        var dtHours = dt.getHours();
        if (dtHours < 10) { dtHours = "0" + dtHours; }
        //var marker = L.marker(new L.LatLng(this.Lat / 1000000, this.Long / 1000000)).bindPopup(dtHours + ":" + dtMins);
        var dtDOM = dt.getDate();
        if (dtDOM < 10) { dtDOM = "0" + dtDOM; }
        var dtYear = dt.getFullYear();
        var dtMon = dt.getMonth() + 1;  // Cttime month starts at 0
        if (dtMon < 10) { dtMon = "0" + dtMon; }
        var theAnnotation = '<div style="color: black; text-shadow:none;"><b>' + this.SerialNo + '</b>'
                     + '<br>' + dtHours + ":" + dtMins + ' / ' + dtDOM + "-" + dtMon + "-" + dtYear
                     + '<br>' + 'Leisure Bat: ' + this.LeisureVoltage + 'V'
                     + '<br>' + 'Alarm Status : ' + this.SargentAlarmArmed
                     + '<br>' + 'Alarm Triggered : ' + this.SargentAlarmTriggered + '</div>';

        var gURL = "https://www.google.co.uk/maps/place/";
        var vLat = this.Lat / 1000000;
        var vLong = this.Long / 1000000;
        gURL = gURL + vLat + "," + vLong + "/@" + vLat + "," + vLong + ",501m/data=!3m1!1e3!4m2!3m1!1s0x0:0x0";
        theAnnotation = theAnnotation + '<br>' + '<a style="color: blue; text-shadow:none;" href="' + gURL + '"target="_blank">Google Map View</a>';

        var pointChecker = this.TimeToFix;

        var firstChar = this.SerialNo.charAt(0);
        if (pointChecker != 255) { // Check if the point was a gps point or timed out (255) and received a point via Masts and reflect with different Icon.
            if (firstChar == 'S') { // Check for what letter the serial number commences with, if it is an 'S' then the unit is a Caravan and return correct Icon.
                    var marker = L.marker(new L.LatLng(this.Lat / 1000000, this.Long / 1000000), { icon: blueCaravanIcon }).bindPopup(theAnnotation);
            }
            else if (firstChar == 'M')
            {
                var marker = L.marker(new L.LatLng(this.Lat / 1000000, this.Long / 1000000), { icon: blueMotorHomeIcon }).bindPopup(theAnnotation);
            }
            else
            {
                var marker = L.marker(new L.LatLng(this.Lat / 1000000, this.Long / 1000000), { icon: blueTestIcon }).bindPopup(theAnnotation);
            }
        } else {
            if (firstChar == 'S') {
                var marker = L.marker(new L.LatLng(this.Lat / 1000000, this.Long / 1000000), { icon: redCaravanIcon }).bindPopup(theAnnotation);
            }
            else if (firstChar == 'M') {
                var marker = L.marker(new L.LatLng(this.Lat / 1000000, this.Long / 1000000), { icon: redMotorHomeIcon }).bindPopup(theAnnotation);
            }
            else {
                var marker = L.marker(new L.LatLng(this.Lat / 1000000, this.Long / 1000000), { icon: redTestIcon }).bindPopup(theAnnotation);
            }
        }
        markers.addLayer(marker);
        markersArray.push(marker);

        marker.on('click', function (e) {
            openPopupNo = markersArray.indexOf(marker);
            var locationNo2 = openPopupNo + 1;
            $("#pPlay").text("Location " + locationNo2 + " of " + markersArray.length);
            gallGoogleURLmrk(marker);

        });

        someData = true;
        noPositions = noPositions + 1;

    });
    if (someData) {

        map.addLayer(markers);
        map.fitBounds(markers.getBounds());

    }
    else {
        if (map.hasLayer(osm)) {
            map.removeLayer(osm);
        }
        return 'No Data';
    }
    $("#pPlay").text("Location 0 of " + noPositions);  //Gives number returned
    return '';   //it would be good to put the last fix info here
}

function FindSargentTracker() {
    if (VDAssetID == "") {
        navigator.notification.alert(
    'Please confirm your vehicle through the Accounts Page',  // message
    alertDismissed,         // callback
    'Swift Command',            // title
    'Done'                  // buttonName
);
        return;
    };
    var aID = VDAssetID; // Only looks for users current selected VDAssetID;
    var uriTrackers = 'https://swiftcommand.azurewebsites.net/api/sargent';
    var assetNo = '13';

    uriTrackers = uriTrackers + '/?&id=' + aID;
    $("#pPlay").text("");  //Clear location info
    $(".btnMapPlayer").hide();
    openPopupNo = 0;


    /* //this worked on release but could timeout when debugging unless a visible breakpoint with focus was set
    //In fact getting rid of this did not cure the problem when debugging
    $.getJSON(uriTrackers)
        .done(function (data) {
            $('#TrackerInfo').text(formatTracker(data));
            galSinglePointMap(data.Lat / 1000000, data.Long / 1000000, data.FixTime);
        })
        .fail(function (jqXHR, textStatus, err) {
            $('#TrackerInfo').text('Error: ' + err + ' Asset ' + uriTrackers);
        });
        */

    //http://api.jquery.com/jQuery.ajax/
    //http://api.jquery.com/jQuery.getJSON/
    //http://stackoverflow.com/questions/4138470/jquery-getjson-with-timeout
    //This is equivalent to getJSON but can set timeout - a problem with getJSON when debugging

    $.ajax({
        dataType: "json",
        url: uriTrackers,
        //data: data,  //we are not sending data, this is a different data to the one below
        timeout: 6000 //6 second timeout  or maybe 30 secs if debugging
    })
            .done(function (data) {
                $('#TrackerInfo').text('Last known Position Pinned to Map');

                var dtRaw = data.sargentData.FixTime;
                var dtNew = dtRaw.replace(" ", "T");
                var dt = new Date(dtNew);
                var dtMins = dt.getMinutes();
                if (dtMins < 10) { dtMins = "0" + dtMins; }
                var dtHours = dt.getHours();
                if (dtHours < 10) { dtHours = "0" + dtHours; }

                var dtDOM = dt.getDate();
                if (dtDOM < 10) { dtDOM = "0" + dtDOM; }
                var dtYear = dt.getFullYear();
                var dtMon = dt.getMonth() + 1;  // ctime month starts at zero
                if (dtMon < 10) { dtMon = "0" + dtMon; }
                var theAnnotation = '<div style="color: black; text-shadow:none;"><b>' + data.sargentData.SerialNo + '</b>'
         + '<br>' + dtHours + ":" + dtMins + ' / ' + dtDOM + "-" + dtMon + "-" + dtYear
         + '<br>' + 'Leisure Bat: ' + data.sargentData.LeisureVoltage + 'V'
         + '<br>' + 'Alarm Status : ' + data.sargentData.SargentAlarmArmed
         + '<br>' + 'Alarm Triggered : ' + data.sargentData.SargentAlarmTriggered + '</div>';
                var gURL = "https://www.google.co.uk/maps/place/";
                var vLat = data.sargentData.Lat / 1000000;
                var vLong = data.sargentData.Long / 1000000;
                gURL = gURL + vLat + "," + vLong + "/@" + vLat + "," + vLong + ",501m/data=!3m1!1e3!4m2!3m1!1s0x0:0x0";
                theAnnotation = theAnnotation + '<br>' + '<a style="color: blue; text-shadow:none;" href="' + gURL + '"target="_blank">Google Map View</a>';

                populateDealersMap(data.dealerData);
                var TimetoFix = data.sargentData.TimeToFix;
                var SerialNo = data.sargentData.SerialNo;
                galSinglePointMapText(data.sargentData.Lat / 1000000, data.sargentData.Long / 1000000, theAnnotation, TimetoFix, SerialNo);
                galGoogleURL(data.sargentData.Lat / 1000000, data.sargentData.Long / 1000000);

            })
        .fail(function (jqXHR, textStatus, err) {
            $('#TrackerInfo').text('Error: ' + err + ' Asset ' + uriTrackers);
        });
}

function GetSargentDay() {
    if (VDAssetID == "") {
        navigator.notification.alert(
    'Please confirm your vehicle through the Accounts Page',  // message
    alertDismissed,         // callback
    'Swift Command',            // title
    'Done'                  // buttonName
);
        return;
    };

    var myDate = document.getElementById("mydatepicker").value;
    if (myDate == "Select date") {
        // Open Date Picker and force user to select a date.
        $(".mydatepicker").datepicker("show");
        return;
    }
    var aID = VDAssetID; // Only looks for users current selected VDAssetID;
    var uriTrackers = 'https://swiftcommand.azurewebsites.net/api/sargent';
    $(".btnMapPlayer").show();
    openPopupNo = 0;
    $("#pPlay").text("");  //Clear location info
    uriTrackers = uriTrackers + '/?gDate=' + myDate + "&id=" + aID;

    $.ajax({
        dataType: "json",
        url: uriTrackers,
        timeout: 5000 //6 second timeout
    })
            .done(function (data) {
                populateDealersMap(data.dealerData); 
                var sRet = galMultiPointMapSargent(data.sargentData);
                $('#TrackerInfo').text('All Points for chosen day returned and Pinned to Map');
            })
        .fail(function (jqXHR, textStatus, err) {
            $('#TrackerInfo').text('Error: ' + err + ' Asset ' + uriTrackers);
        });
}

function GetSargentFleet() {
    var aID = VDAssetID; // Only looks for users current selected VDAssetID;
    var uriTrackers = 'https://swiftcommand.azurewebsites.net/api/sargent';
    $(".btnMapPlayer").show();
    openPopupNo = 0;
    $("#pPlay").text("");  //Clear location info

    var myDate = "GetFleet"; // as opposed to a date which would get the day for an id, the AssetID is sent as a lookup for the Asset data e.g. owner etc

    var assetNo = '12';
    uriTrackers = uriTrackers + '/?gDate=' + myDate + "&id=" + aID;

    $.ajax({
        dataType: "json",
        url: uriTrackers,
        timeout: 10000 //6 second timeout
    })
            .done(function (data) {
                populateDealersMap(data.dealerData);
                var sRet = galMultiPointMapSargent(data.sargentData);
                $('#TrackerInfo').text('All Units Returned and Pinned to Map');

            })
        .fail(function (jqXHR, textStatus, err) {
            $('#TrackerInfo').text('Error: ' + err + ' Asset ' + uriTrackers);
        });
}

function formatTracker(item) {
    return item.Lat / 1000000 + ',' + item.Long / 1000000 + '   ' + item.FixTime;
}

function populateDealersMap(theData) {
    var latlng2 = L.latLng(54.530197, -1.069904); //guisborough
    if (map == null) {
        map = L.map('map').setView(latlng2, 15).addLayer(osm);
        L.easyButton('<<', function () {
            try {
                title: 'Select First Point'
                markersArray[openPopupNo].closePopup();
                openPopupNo = 0;
                markersArray[openPopupNo].openPopup();
                locationNo = openPopupNo + 1;
                $("#pPlay").text("Location " + locationNo + " of " + markersArray.length);
                gallGoogleURLmrk(markersArray[openPopupNo]);
            }
            catch (error) {
// do nothing
            }
        }).addTo(map);

        L.easyButton('<', function () {
            try{
            markersArray[openPopupNo].closePopup();
            openPopupNo--;
            if (openPopupNo < 0) { openPopupNo = 0; }
            markersArray[openPopupNo].openPopup();
            locationNo = openPopupNo + 1;
            $("#pPlay").text("Location " + locationNo + " of " + markersArray.length);
            gallGoogleURLmrk(markersArray[openPopupNo]);
        }
            catch (error) {
        // do nothing
    }
        }).addTo(map);

        L.easyButton('>', function () {
            try{
            markersArray[openPopupNo].closePopup();
            openPopupNo++;
            if (openPopupNo >= markersArray.length) { openPopupNo = markersArray.length - 1; }
            markersArray[openPopupNo].openPopup();
            locationNo = openPopupNo + 1;
            $("#pPlay").text("Location " + locationNo + " of " + markersArray.length);
            gallGoogleURLmrk(markersArray[openPopupNo]);
        }
            catch (error) {
// do nothing
}
        }).addTo(map);

        L.easyButton('>>', function () {
            try {
             markersArray[openPopupNo].closePopup();
            openPopupNo = markersArray.length - 1;
            markersArray[openPopupNo].openPopup();
            locationNo = openPopupNo + 1;
            $("#pPlay").text("Location " + locationNo + " of " + markersArray.length);
            gallGoogleURLmrk(markersArray[openPopupNo]);
        }
            catch (error) {
// do nothing
}
        }).addTo(map);
    }
    else {
        if (map.hasLayer(markers)) {
            map.removeLayer(markers);
        }
        if (map.hasLayer(marker)) {
            map.removeLayer(marker);
        }
        map.removeLayer(osm);
        map.setView(latlng2, 15).addLayer(osm);
    }
    //create the marker group
    markers = new L.LayerGroup();
    var someData = false;
    noPositions = 0;
    markersArray = [];

    $.each(theData, function (item) {
        //var theAnnotation = '<b>' + this.Name + '</b>';
        var theAnnotation = '<div style="color: black; text-shadow:none;"><b>' + this.Name + '</b>';
        if (this.House_Number_or_Name != null) {
            theAnnotation = theAnnotation + '<br>' + this.House_Number_or_Name;
        }
        if ((this.Street_Address1 != "") && (this.Street_Address1 != null)) {
            theAnnotation = theAnnotation + '<br>' + this.Street_Address1;
        }
        if ((this.Street_Address2 != "") && (this.Street_Address2 != null)) {
            theAnnotation = theAnnotation + '<br>' + this.Street_Address2;
        }
        if ((this.Street_Address3 != "") && (this.Street_Address3 != null)) {
            theAnnotation = theAnnotation + '<br>' + this.Street_Address3;
        }
        if ((this.Town_or_City != "") && (this.Town_or_City != null)) {
            theAnnotation = theAnnotation + '<br>' + this.Town_or_City;
        }
        if ((this.County != "") && (this.County != null)) {
            theAnnotation = theAnnotation + '<br>' + this.County;
        }
        if ((this.PostCode != "") && (this.PostCode != null)) {
            theAnnotation = theAnnotation + '<br>' + this.PostCode;
        }
        if ((this.DealerWebSite != "") && (this.DealerWebSite != null)) {
            theAnnotation = theAnnotation + '<br>' + 'www <a  href="' + this.DealerWebSite + '"target="_blank">' + this.DealerWebSite + '</a>';
        }
        if ((this.Phone1 != "") && (this.Phone1 != null)) {
            theAnnotation = theAnnotation + '<br>' + 'Sales <a href="tel:' + this.Phone1 + '">' + this.Phone1 + '</a>';
        }
        if ((this.Phone2 != "") && (this.Phone2 != null)) {
            theAnnotation = theAnnotation + '<br>' + 'Service <a href="tel:' + this.Phone2 + '">' + this.Phone2 + '</a>';
        }
        if ((this.Email1 != "") && (this.Email1 != null)) {
            theAnnotation = theAnnotation + '<br>' + ' Sales <a href="mailto:' + this.Email1 + '?Subject=Enquiry%20from%20Swift%20Command%20WebSite">' + this.Email1 + '</a>';
        }
        if ((this.Email2 != "") && (this.Email2 != null)) {
            theAnnotation = theAnnotation + '<br>' + 'Service <a href="mailto:' + this.Email2 + '?Subject=Enquiry%20from%20Swift%20Command%20WebSite"> ' + this.Email2 + '</a>';
        };
        theAnnotation = theAnnotation + '</div>';
        var gURL = "https://www.google.co.uk/maps/place/";
        var vLat = this.Lat;
        var vLong = this.Long;
        gURL = gURL + vLat + "," + vLong + "/@" + vLat + "," + vLong + ",501m/data=!3m1!1e3!4m2!3m1!1s0x0:0x0";
        theAnnotation = theAnnotation + '<br>' + '<a style="color: blue; text-shadow:none;" href="' + gURL + '"target="_blank">Google Map View</a>';

        var test = this.Lat;
                     var test2 = this.Long;
                     if ((test != null) && (test2 != null)) {
                         var marker = L.marker(new L.LatLng(this.Lat, this.Long), { icon: greenDealerIcon }).bindPopup(theAnnotation).addTo(markers);

                         //markers.addLayer(marker);
                         //markersArray.push(marker);

                         marker.on('click', function (e) {
                             openPopupNo = markersArray.indexOf(marker);
                             var locationNo2 = openPopupNo + 1;
                             gallGoogleURLmrk(marker);

                         });

                         someData = true;
                     }
    });
    if (someData) {

        //map.addLayer(markers);
        //map.fitBounds(markers.getBounds());

    }
    else {
        if (map.hasLayer(osm)) {
            map.removeLayer(osm);
        }
        return 'No Data';
    }

    var baseLayers = {
    };

    var overlayMaps = {
        "Dealer Locations": markers
    };
    if (firstloadview == "true") {
        L.control.scale().addTo(map);
        L.control.layers(baseLayers, overlayMaps).addTo(map).setPosition('topleft');
        $("#mydatepicker").css("z-index", "2000");
        $("#mappingheader").css("z-index", "3000");
    }
    firstloadview = "false";
    return '';   //it would be good to put the last fix info here
}