// Accounts Page Controller
VanID = "";

document.addEventListener('deviceready', onDeviceReady, false);

function onDeviceReady() {
    $("#UDMobile_Alerts").focusin(function (event) { UpdateOnlineOnly(); });
    $("#UDEmail_Alerts").focusin(function (event) { UpdateOnlineOnly(); });
    // Android full screen does not work well with SoftKeyboard. So we set Cordova on Android as Fullscreen False and then hide the Status bar to give us a full screen.
    // We then on focus of the input elements we show the Status bar which then allows the soft keyboard to pop up and overlay and not cover our input buttons.
    // Why was this never EVER documented wibble gibble grrrrr.
    if (devicePlatform == "Android") {
        $("#UDlogin").focusin(function (event) { StatusBar.show(); });
        $("#UDpassword").focusin(function (event) { StatusBar.show(); });
        $("#UDlogin").focusout(function (event) { checkAccountDetails(); StatusBar.hide(); });
        $("#UDpassword").focusout(function (event) { checkAccountDetails(); StatusBar.hide(); });
    }
    else if (devicePlatform == "iOS") {
        $("#UDlogin").focusout(function (event) { checkAccountDetails(); });
        $("#UDpassword").focusout(function (event) { checkAccountDetails(); });
    };
    // End of Android fix for keyboard overlay not to cover input field.
    vehicleList.addEventListener('click', getVehicleData, false); // Allows user to scroll through and a clear tap will select the unit they wish to connect to
    get_account_details.addEventListener('click', GetAccountDetails, false);
    switch_vehicles.addEventListener('click', switchVehicles, false);
    if (vanstored == "no") {
        showListPage();
} else{
showSinglePage();
}
};

function UpdateOnlineOnly() {
    navigator.notification.alert(
'Alerts Mobile and Email are updatable via your account at Swiftcommand.co.uk only.',  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);
}

function showListPage() {
    ListPage.hidden = false;
    SinglePage.hidden = true;
};

function showSinglePage() {
    ListPage.hidden = true;
    SinglePage.hidden = false;
};

function GetAccountDetails() {
    // id is selected VanID.
    var id = 0;
    var cmd = 0;
    if ((UDlogin == null) || (UDlogin == "") || (UDpassword == null) || (UDpassword == ""))
    {
        navigator.notification.alert(
'Please fill in your tracking email and password',  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);
        return;
    }
    $("#settings").addClass('ui-disabled');
    $.mobile.loading("show", {
        text: "Connect to Web Server ...",
        textVisible: true
    });
    var urlAccountDetails = 'https://swiftcommand.azurewebsites.net/api/AccountApi/GetAccountDetails';

    urlAccountDetails = urlAccountDetails ;

    $.ajax({
        dataType: "json",
        url: urlAccountDetails,
        headers: { 'Authorization': 'Account ' + btoa(UDlogin + ':' + UDpassword) },
        timeout: 15000 //10 second timeout  or maybe 30 secs if debugging
    })
        .done(function (data) {
            $.mobile.loading("hide");
            $("#settings").removeClass('ui-disabled');
            PostAccountDetails(data.userData);
            PostVehicleDetails(data.vehicleData);
            $("#get_account_details").text('Please select a vehicle below');
        })
    .fail(function (jqXHR, textStatus, err) {
        $.mobile.loading("hide");
        $("#settings").removeClass('ui-disabled');
        var notificationMessage = "";
        if (err == "Forbidden") {
            notificationMessage = "Please check your username and password entered.";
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

function PostAccountDetails(data) {
    UDtitle = data.Title;
    UDFirst_Name = data.First_Name;
    UDSurname = data.Surname;
    UDHouse_Number_or_Name = data.House_Number_or_Name;
    UDStreet_Address1 = data.Street_Address1;
    UDStreet_Address2 = data.Street_Address2;
    UDStreet_Address3 = data.Street_Address3;
    UDTown_or_City = data.Town_or_City;
    UDCounty = data.County;
    UDPostCode = data.PostCode;
    UDHome_Phone = data.Home_Phone;
    UDMobile_Phone = data.Mobile_Phone;
    UDMobile_Alerts = data.Mobile_Alerts;
    UDEmail_Alerts = data.Email_Alerts;

    // Once data is loaded then call save function to write all data to local storage.
    SaveUserData();
}

function PostVehicleDetails(data) {
    vehicleList.innerHTML = '';
    $.each(data, function (item) {
      
        var listItem = document.createElement('li'),
html = '<b>' + this.Make + '</b>' +
' - ' + this.Model + ' - ' +
this.ModelRange + ' - ' + this.YOM + '<br/><b> Serial No: ' + this.SerialNo + '</b>';
        /*
        var listItem = document.createElement('li'),
html = '<a href="#"><b>' + this.Make + '</b>' +
' - ' + this.Model + ' - ' +
this.ModelRange + ' - ' + this.YOM + '<br/><b> Serial No: ' + this.SerialNo + '</b></a>';
*/
        listItem.dataset.Make = this.Make;
        listItem.dataset.Model = this.Model;
        listItem.dataset.ModelRange = this.ModelRange;
        listItem.dataset.SerialNo = this.SerialNo;
        listItem.dataset.YOM = this.YOM;
        listItem.dataset.VanID = this.AssetID;
        listItem.dataset.BarCode = this.BarCode;
        listItem.dataset.DealerID = this.DealerID;
        listItem.dataset.DealerName = this.DealerName;
        listItem.dataset.DealerHouse_Number_or_Name = this.DealerHouse_Number_or_Name;
        listItem.dataset.DealerStreet_Address1 = this.DealerStreet_Address1;
        listItem.dataset.DealerStreet_Address2 = this.DealerStreet_Address2;
        listItem.dataset.DealerStreet_Address3 = this.DealerStreet_Address3;
        listItem.dataset.DealerTown_or_City = this.DealerTown_or_City;
        listItem.dataset.DealerCounty = this.DealerCounty;
        listItem.dataset.DealerPostCode = this.DealerPostCode;
        listItem.dataset.DealerWebSite = this.DealerWebSite;
        listItem.dataset.DealerPhone1 = this.DealerPhone1;
        listItem.dataset.DealerPhone2 = this.DealerPhone2;
        listItem.dataset.DealerEmail1 = this.DealerEmail1;
        listItem.dataset.DealerEmail2 = this.DealerEmail2;
        listItem.dataset.DealerLat = this.DealerLat;
        listItem.dataset.DealerLong = this.DealerLong;
        listItem.dataset.SoftwareVer = this.SoftwareVer;
        listItem.dataset.IMEI = this.IMEI;
        listItem.dataset.CPSWVer = this.CPSWVer;
        listItem.dataset.PSUSWVer = this.PSUSWVer;
        listItem.innerHTML = html;
        $("#vehicleList ").append(listItem);

        //vehicleList.appendChild(listItem)
    });
    $("#vehicleList").listview("refresh");
}

function getVehicleData(e) {
    var test = e.target.dataset.SerialNo;
    if (test == undefined) {
        return;
    };
    showSinglePage();

    VDSerialNo = e.target.dataset.SerialNo;
    VDMake = e.target.dataset.Make;
    VDModelRange = e.target.dataset.ModelRange;
    VDModel = e.target.dataset.Model;
    VDYOM = e.target.dataset.YOM;
    VDAssetID = e.target.dataset.VanID;
    VDBarCode = e.target.dataset.BarCode;
    VDDealerID = e.target.dataset.DealerID;
    VDName = e.target.dataset.DealerName;
    VDHouse_Number_or_Name = e.target.dataset.DealerHouse_Number_or_Name;
    VDStreet_Address1 = e.target.dataset.DealerStreet_Address1;
    VDStreet_Address2 = e.target.dataset.DealerStreet_Address2;
    VDStreet_Address3 = e.target.dataset.DealerStreet_Address3;
    VDTown_or_City = e.target.dataset.DealerTown_or_City;
    VDCounty = e.target.dataset.DealerCounty;
    VDPostCode = e.target.dataset.DealerPostCode;
    VDWebSite = e.target.dataset.DealerWebSite;
    vDPhone = e.target.dataset.DealerPhone1;
    VDPhone2 = e.target.dataset.DealerPhone2;
    VDEmail1 = e.target.dataset.DealerEmail1;
    VDEmail2 = e.target.dataset.DealerEmail2;
    VDLat = e.target.dataset.DealerLat;
    VDLong = e.target.dataset.DealerLong;
    VDLat = e.target.dataset.DealerLat;
    VDLong = e.target.dataset.DealerLong;
    VDIMEI = e.target.dataset.IMEI;
    VDPT1SoftVer = e.target.dataset.SoftwareVer;
    VDCPSWVer = e.target.dataset.CPSWVer;
    VDPSUSWVer = e.target.dataset.PSUSWVer;
    vanstored = "yes";
    SaveVehicleData(); // Save above items to Local Storage
}

function switchVehicles() {
    vehicleList.innerHTML = '';
    RemoteConnect = 0; // Reset Remote connection to force auto update of vehicle status.
    ClearVehicleData();
    showListPage();
    $("#get_account_details").text('Get Vehicle Details');
    alertsPageReset(); //Resets the alerts page so that the user has to redownload data
}

function checkAccountDetails() {
    UDlogin = $("#UDlogin").val();
    if (UDpassword != $("#UDpassword").val()) {
        UDpassword = $("#UDpassword").val();
        $("#get_account_details").text('Get Vehicle Details');
        clearLocalStorage();
    } else {
        UDpassword = $("#UDpassword").val();

    }

    if ((UDlogin == "") || (UDpassword == "")) {
        clearLocalStorage();
    }
}

function clearLocalStorage() {
    ClearUserData();
    ClearVehicleData();
    vanstored = "no";
    vehicleList.innerHTML = '';
    selected_vehicle.innerHTML = '';
    showListPage();
};
