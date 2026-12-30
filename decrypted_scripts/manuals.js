// Controls and functions for Manuals Page
var manualUrl = "";

document.addEventListener("deviceready", onDeviceReady, false);

// device APIs are available
//
function onDeviceReady() {
};

function updateManuals() {
    if (vanstored != "yes") {
        caravanManuals2016.hidden = true;
        caravanManuals2017.hidden = true;
        caravanManuals2018.hidden = true;
        motorhomeManuals2016.hidden = true;
        motorhomeManuals2017.hidden = true;
        motorhomeManuals2018.hidden = true;
        NoManuals.hidden = false;
        WrongYom.hidden = true;
        return;
    }
    // below code to ammend 26/09/16 does not work for 2017 vehicles so will not list model types.
    if ((VDYOM != "2016") && (VDYOM != "2017") && (VDYOM != "2018")) { // if YOM is not equal to 2016 or 2017 just ask customer to report to Support.
        WrongYom.hidden = false;
        NoManuals.hidden = true;
        GotManuals.hidden = true;
        caravanManuals2016.hidden = true;
        caravanManuals2017.hidden = true;
        caravanManuals2018.hidden = true;
        motorhomeManuals2016.hidden = true;
        motorhomeManuals2017.hidden = true;
        motorhomeManuals2018.hidden = true;
        return;
    }
    var firstChar = VDSerialNo.charAt(0);
    if (firstChar == 'S') {
        WrongYom.hidden = true;
        NoManuals.hidden = true;
        GotManuals.hidden = false;
        motorhomeManuals2016.hidden = true;
        motorhomeManuals2017.hidden = true;
        motorhomeManuals2018.hidden = true;
        if (VDYOM == "2016") {
            caravanManuals2016.hidden = false;
            caravanManuals2017.hidden = true;
            caravanManuals2018.hidden = true;
        } else if (VDYOM == "2017") {
            caravanManuals2016.hidden = true;
            caravanManuals2017.hidden = false;
            caravanManuals2018.hidden = true;
        } else {
        caravanManuals2016.hidden = true;
        caravanManuals2017.hidden = true;
        caravanManuals2018.hidden = false;
    }
    }
    else { // ammended here not to check for motorhomes, so if first check fails at least we show motorhomes.
        WrongYom.hidden = true;
        NoManuals.hidden = true;
        caravanManuals2016.hidden = true;
        caravanManuals2017.hidden = true;
        caravanManuals2018.hidden = true;
        if (VDYOM == "2016") {
            motorhomeManuals2016.hidden = false;
            motorhomeManuals2017.hidden = true;
            motorhomeManuals2018.hidden = true;
        } else if (VDYOM == "2017") {
            motorhomeManuals2016.hidden = true;
            motorhomeManuals2017.hidden = false;
            motorhomeManuals2018.hidden = true;
        } else {
            motorhomeManuals2016.hidden = true;
        motorhomeManuals2017.hidden = true;
        motorhomeManuals2018.hidden = false;
    }
    }
};

function LoadCaravanManualUrl2016() {
    var selected = $("#camanualselect2016").val();
    switch (selected) {
        case "1":
            manualUrl = 'Conqueror_Elite_Elegance_Continental_owners_Handbook.pdf';
            break;
        case "2":
            manualUrl = '2016_Conqueror_Elite_Elegance_Continental_tech_book.pdf';
            break;
    }
    if (devicePlatform == "Android") {
        $("#camanual_button1").addClass('ui-disabled');
        handleDocumentWithURL(
function (success) {
    $("#camanual_button1").removeClass('ui-disabled');
    console.log('success');
},
function (error) {
    $("#camanual_button1").removeClass('ui-disabled');
    console.log('failure');
    if (error == 53) {
        console.log('No app that handles this file type.');
    }
},
'https://swiftcommand.azurewebsites.net/Content/Manuals/Caravans2016/' + manualUrl +''
);
    }
    else if (devicePlatform == "iOS") {
        cordova.InAppBrowser.open('https://swiftcommand.azurewebsites.net/Content/Manuals/Caravans2016/' + manualUrl + '', '_blank', 'enableViewportScale=yes,location=no'); // Loads in web browser with Done Button which returns to mobile app
    }
};

function LoadCaravanManualUrl2017() {
    var selected = $("#camanualselect2017").val();
    switch (selected) {
        case "1":
            manualUrl = '2017-Swift-Group-Quick-Start-Guide-web.pdf';
            break;
        case "2":
            manualUrl = '2017-Swift-Group-Tourer-Handbook-web.pdf';
            break;
        case "3":
            manualUrl = '2017-Swift-Group-Tourer-combined-tech-book-web.pdf';
            break;
    }
    if (devicePlatform == "Android") {
        $("#camanual_button2").addClass('ui-disabled');
        handleDocumentWithURL(
function (success) {
    $("#camanual_button2").removeClass('ui-disabled');
    console.log('success');
},
function (error) {
    $("#camanual_button2").removeClass('ui-disabled');
    console.log('failure');
    if (error == 53) {
        console.log('No app that handles this file type.');
    }
},
'https://swiftcommand.azurewebsites.net/Content/Manuals/Caravans2017/' + manualUrl +''
);
    }
    else if (devicePlatform == "iOS") {
        cordova.InAppBrowser.open('https://swiftcommand.azurewebsites.net/Content/Manuals/Caravans2017/' + manualUrl + '', '_blank', 'enableViewportScale=yes,location=no'); // Loads in web browser with Done Button which returns to mobile app
    }
};

function LoadCaravanManualUrl2018() {
    var selected = $("#camanualselect2018").val();
    switch (selected) {
        case "1":
            manualUrl = '2018-Touring-Caravan-Quick-Start-Guide.pdf';
            break;
        case "2":
            manualUrl = '2018-Swift-Tourer-Handbook-web.pdf';
            break;
        case "3":
            manualUrl = '2018-Basecamp-Owners-Handbook-web.pdf';
            break;
        case "4":
            manualUrl = '2018-Touring-Caravan-Technical-Handbook.pdf';
            break;
    }
    if (devicePlatform == "Android") {
        $("#camanual_button3").addClass('ui-disabled');
        handleDocumentWithURL(
function (success) {
    $("#camanual_button3").removeClass('ui-disabled');
    console.log('success');
},
function (error) {
    $("#camanual_button3").removeClass('ui-disabled');
    console.log('failure');
    if (error == 53) {
        console.log('No app that handles this file type.');
    }
},
'https://swiftcommand.azurewebsites.net/Content/Manuals/Caravans2018/' + manualUrl + ''
);
    }
    else if (devicePlatform == "iOS") {
        cordova.InAppBrowser.open('https://swiftcommand.azurewebsites.net/Content/Manuals/Caravans2018/' + manualUrl + '', '_blank', 'enableViewportScale=yes,location=no'); // Loads in web browser with Done Button which returns to mobile app
    }
};

function LoadMotorhomeManualUrl2016() {
    var selected = $("#mhmanualselect2016").val();
    switch (selected) {
        case "1":
            manualUrl = '2016_Motorhome_Owners_Handbook.pdf';
            break;
        case "2":
            manualUrl = '2016_Bolero_Motorhome_tech_book.pdf';
            break;
        case "3":
            manualUrl = '2016_Kon-tiki_Motorhome_tech_book.pdf';
            break;
    }
    if (devicePlatform == "Android") {
        $("#mhmanual_button1").addClass('ui-disabled');
        handleDocumentWithURL(
function (success) {
    $("#mhmanual_button1").removeClass('ui-disabled');
    console.log('success');
},
function (error) {
    $("#mhmanual_button1").removeClass('ui-disabled');
    console.log('failure');
    if (error == 53) {
        console.log('No app that handles this file type.');
    }
},
'https://swiftcommand.azurewebsites.net/Content/Manuals/Motorhomes2016/' + manualUrl + ''
);
    }
    else if (devicePlatform == "iOS") {
        cordova.InAppBrowser.open('https://swiftcommand.azurewebsites.net/Content/Manuals/Motorhomes2016/' + manualUrl + '', '_blank', 'enableViewportScale=yes,location=no'); // Loads in web browser with Done Button which returns to mobile app
    }
};

function LoadMotorhomeManualUrl2017() {
    var selected = $("#mhmanualselect2017").val();
    switch (selected) {
        case "1":
            manualUrl = '2017-Swift-Group-Quick-Start-Guide-web.pdf';
            break;
        case "2":
            manualUrl = '2017-Autocruise-Van-Conversion-Handbook-web.pdf';
            break;
        case "3":
            manualUrl = '2017-Swift-Group-Motorhomes-Handbook-web.pdf';
            break;
        case "4":
            manualUrl = '2017-Escape-Motorhome-tech-book-web.pdf';
            break;
        case "5":
            manualUrl = '2017-Swift-Group-Motorhome-combined-tech-book-web.pdf';
            break;
    }
    if (devicePlatform == "Android") {
        $("#mhmanual_button2").addClass('ui-disabled');
        handleDocumentWithURL(
function (success) {
    $("#mhmanual_button2").removeClass('ui-disabled');
    console.log('success');
},
function (error) {
    $("#mhmanual_button2").removeClass('ui-disabled');
    console.log('failure');
    if (error == 53) {
        console.log('No app that handles this file type.');
    }
},
'https://swiftcommand.azurewebsites.net/Content/Manuals/Motorhomes2017/' + manualUrl + ''
);
    }
    else if (devicePlatform == "iOS") {
        cordova.InAppBrowser.open('https://swiftcommand.azurewebsites.net/Content/Manuals/Motorhomes2017/' + manualUrl + '', '_blank', 'enableViewportScale=yes,location=no'); // Loads in web browser with Done Button which returns to mobile app
    }
};

function LoadMotorhomeManualUrl2018() {
    var selected = $("#mhmanualselect2018").val();
    switch (selected) {
        case "1":
            manualUrl = '2018-Motorhome-Quick-Start-Guide.pdf';
            break;
        case "2":
            manualUrl = '2018-Motorhome-Owners-Handbook-web.pdf';
            break;
        case "3":
            manualUrl = '2018-Motorhome-Technical-Handbook.pdf';
            break;
        case "4":
            manualUrl = '2018-Select-Van-Conversion-Technical-Handbook.pdf';
            break;
    }
    if (devicePlatform == "Android") {
        $("#mhmanual_button3").addClass('ui-disabled');
        handleDocumentWithURL(
function (success) {
    $("#mhmanual_button3").removeClass('ui-disabled');
    console.log('success');
},
function (error) {
    $("#mhmanual_button3").removeClass('ui-disabled');
    console.log('failure');
    if (error == 53) {
        console.log('No app that handles this file type.');
    }
},
'https://swiftcommand.azurewebsites.net/Content/Manuals/Motorhomes2018/' + manualUrl + ''
);
    }
    else if (devicePlatform == "iOS") {
        cordova.InAppBrowser.open('https://swiftcommand.azurewebsites.net/Content/Manuals/Motorhomes2018/' + manualUrl + '', '_blank', 'enableViewportScale=yes,location=no'); // Loads in web browser with Done Button which returns to mobile app
    }
};

function OpenWebLink(obj) {
    var webpagelink = "no";
    var webLinkID = obj.getAttribute("rel");
    switch (webLinkID) {
        case "swiftWeb":
            manualUrl = 'https://www.swiftgroup.co.uk/';
            webpagelink = "yes";
            break;
        case "swiftTalk":
            manualUrl = 'https://www.swift-talk.co.uk/';
            webpagelink = "yes";
            break;
        case "swiftTV":
            manualUrl = 'http://www.swifttv.co.uk/'; //cannot be https
            webpagelink = "yes";
            break;
        case "swiftConnect": 
            manualUrl = 'https://www.swiftdirect.co.uk/login.aspx';
            webpagelink = "yes";
            break;
        case "indexpagehelp":
            manualUrl = 'AppUserManual/Menu.pdf';
            break;
        case "heatingpagehelp":
            manualUrl = 'AppUserManual/Heating.pdf';
            break;
        case "heatingpagehelpAlde":
            manualUrl = 'AppUserManual/HeatingAlde.pdf';
            break;
        case "heatingpagehelpTruma":
            manualUrl = 'AppUserManual/HeatingTruma.pdf';
            break;
        case "heatingpagehelpWhale":
            manualUrl = 'AppUserManual/HeatingWhale.pdf';
            break;
        case "waterpagehelp":
            manualUrl = 'AppUserManual/Water.pdf';
            break;
        case "lightingpagehelp":
            manualUrl = 'AppUserManual/Lighting.pdf';
            break;
        case "powerpagehelp":
            manualUrl = 'AppUserManual/Power.pdf';
            break;
        case "trackingpagehelp":
            manualUrl = 'AppUserManual/Remote.pdf';
            break;
        case "accountspagehelp":
            manualUrl = 'AppUserManual/Account.pdf';
            break;
        case "bluetoothpagehelp":
            if (devicePlatform == "iOS")
            {
                manualUrl = 'AppUserManual/BTiOS.pdf';
            }
            else
            {
                manualUrl = 'AppUserManual/BTAndroid.pdf';
            }
            break;
        case "fullmanualhelp":
            if (devicePlatform == "iOS") {
                manualUrl = 'AppUserManual/AppUserGuideIosv1.8.pdf';
            }
            else {
                manualUrl = 'AppUserManual/AppUserGuidev1.8.pdf';
            }
            break;
        case "Alkopagehelp":
            manualUrl = 'AppUserManual/AL-Ko.pdf';
            break;
        case "Linkspagehelp":
            manualUrl = 'AppUserManual/Links.pdf';
            break;
        case "Thatchampagehelp":
            manualUrl = 'AppUserManual/Tracking.pdf';
            break;
    };
    if (webpagelink == "no") {
        if (devicePlatform == "Android") {
            $('[rel=' + webLinkID + ']').addClass('ui-disabled');
            handleDocumentWithURL(

    function (success) {
        $('[rel=' + webLinkID + ']').removeClass('ui-disabled');
        console.log('success');
    },
    function (error) {
        $('[rel=' + webLinkID + ']').removeClass('ui-disabled');
        console.log('failure');
        if (error == 53) {
            console.log('No app that handles this file type.');
        }
    },
    'https://swiftcommand.azurewebsites.net/Content/' + manualUrl + ''
    );
        }
        else if (devicePlatform == "iOS") {
            cordova.InAppBrowser.open('https://swiftcommand.azurewebsites.net/Content/' + manualUrl + '', '_blank', 'enableViewportScale=yes,location=no'); // Loads in web browser with Done Button which returns to mobile app
        }

    }
    else {
        if (devicePlatform == "Android") {
            cordova.InAppBrowser.open( manualUrl + '', '_self', 'location=yes'); // Loads in web browser with Done Button which returns to mobile app
        }
        else if (devicePlatform == "iOS") {
            cordova.InAppBrowser.open( manualUrl + '', '_system', 'enableViewportScale=yes,location=no'); // Loads in web browser with Done Button which returns to mobile app
        };

    };
};