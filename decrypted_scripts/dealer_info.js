// Dealer Info Controller
var gURL = "https://www.google.co.uk/maps/place/";

function UpdateDealerInfo() {

    var dealer_info = '<h2>'+VDName+'</h2>';
    if (VDHouse_Number_or_Name != "null") {
        dealer_info = dealer_info + '<br>' + VDHouse_Number_or_Name;
    }
    if ((VDStreet_Address1 != "") && (VDStreet_Address1 != "null")) {
        dealer_info = dealer_info + '<br>' + VDStreet_Address1;
    }
    if ((VDStreet_Address2 != "") && (VDStreet_Address2 != "null")) {
        dealer_info = dealer_info + '<br>' + VDStreet_Address2;
    }
    if ((VDStreet_Address3 != "") && (VDStreet_Address3 != "null")) {
        dealer_info = dealer_info + '<br>' + VDStreet_Address3;
    }
    if ((VDTown_or_City != "") && (VDTown_or_City != "null")) {
        dealer_info = dealer_info + '<br>' + VDTown_or_City;
    }
    if ((VDCounty != "") && (VDCounty != "null")) {
        dealer_info = dealer_info + '<br>' + VDCounty;
    }
    if ((VDPostCode != "") && (VDPostCode != "null")) {
        dealer_info = dealer_info + '<br>' + VDPostCode;
    }

    //dealer_info = dealer_info + '<br>' + '<a style="color: white;" class="btn btn-xs btn-primary" href="' + gURL + '"target="_blank"><span class="glyphicon glyphicon-map-marker" /> Google Map View</a>';

    dealer_address_details.innerHTML = '';
    dealer_address_details.innerHTML = dealer_info;


    var dealer_contact_info = "";
     if ((VDWebSite != "") && (VDWebSite != "null")) {
        dealer_contact_info = dealer_contact_info + 'www <a  href="#" onclick="event.preventDefault(); dealer_website(); return false;">' + VDWebSite + '</a>';
    }
    if ((vDPhone != "") && (vDPhone != "null")) {
        dealer_contact_info = dealer_contact_info + '<br>' + 'Sales <a href="tel:' + vDPhone + '">' + vDPhone + '</a>';
    }
    if ((VDPhone2 != "") && (VDPhone2 != "null")) {
        dealer_contact_info = dealer_contact_info + '<br>' + 'Service <a href="tel:' + VDPhone2 + '">' + VDPhone2 + '</a>';
    }
    if ((VDEmail1 != "") && (VDEmail1 != "null")) {
        dealer_contact_info = dealer_contact_info + '<br>' + ' Sales <a href="mailto:' + VDEmail1 + '?Subject=Enquiry%20from%20Swift%20Command%20WebSite">' + VDEmail1 + '</a>';
    }
    if ((VDEmail2 != "") && (VDEmail2 != "null")) {
        dealer_contact_info = dealer_contact_info + '<br>' + 'Service <a href="mailto:' + VDEmail2 + '?Subject=Enquiry%20from%20Swift%20Command%20WebSite">' + VDEmail2 + '</a>';
    };
    gURL = gURL + VDLat + "," + VDLong + "/@" + VDLat + "," + VDLong + ",501m/data=!3m1!1e3!4m2!3m1!1s0x0:0x0";

    dealer_contact_details.innerHTML = '';
    dealer_contact_details.innerHTML = dealer_contact_info;
};


function dealer_locate() {
    if (devicePlatform == "Android") {
        cordova.InAppBrowser.open(gURL, '_self', 'location=yes'); // Loads in web browser with Done Button which returns to mobile app
    }
    else if (devicePlatform == "iOS") {
        cordova.InAppBrowser.open(gURL, '_blank', 'enableViewportScale=yes,location=no'); // Loads in web browser with Done Button which returns to mobile app
    };
}

function dealer_website() {
    if (devicePlatform == "Android") {
        cordova.InAppBrowser.open(VDWebSite, '_self', 'location=yes'); // Loads in web browser with Done Button which returns to mobile app
    }
    else if (devicePlatform == "iOS") {
        cordova.InAppBrowser.open(VDWebSite, '_blank', 'enableViewportScale=yes,location=no'); // Loads in web browser with Done Button which returns to mobile app
    };


}