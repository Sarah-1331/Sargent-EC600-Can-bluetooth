// 

var vanstored = "no";
var UDlogin;
var UDpassword;
var UDtitle;
var UDFirst_Name;
var UDSurname;
var UDHouse_Number_or_Name;
var UDStreet_Address1;
var UDStreet_Address2;
var UDStreet_Address3;
var UDTown_or_City;
var UDCounty;
var UDPostCode;
var UDHome_Phone;
var UDMobile_Phone;
var UDMobile_Alerts;
var UDEmail_Alerts;

var VDSerialNo;
var VDMake;
var VDModelRange;
var VDModel;
var VDYOM;
var VDAssetID;
var VDBarCode;
var VDDealerID;
var VDName;
var VDHouse_Number_or_Name;
var VDStreet_Address1;
var VDStreet_Address2;
var VDStreet_Address3;
var VDTown_or_City;
var VDCounty;
var VDPostCode;
var VDWebSite;
var vDPhone1
var VDPhone2;
var VDEmail1;
var VDEmail2;
var VDLat;
var VDLong;
var VDIMEI = 0;
var VDPT1SoftVer = 0;
var VDCPSWVer = 0;
var VDPSUSWVer = 0;
var retrievedObject;
var HeatingData;
var StoredHeaterType;
var StoredFridgeType;
var StoredAirConType;

var heating_data_load = '{ "allh1": "7", "allm1": "30", "allt1": "19", "allw1":"1", "allh2": "9", "allm2": "0", "allt2": "11", "allw2": "0", "allh3": "17", "allm3": "0", "allt3": "21", "allw3": "1", "allh4": "21", "allm4": "30", "allt4": "11", "allw4": "0", "monh1": "7", "monm1": "30", "mont1": "19", "monw1":"1", "monh2": "9", "monm2": "0", "mont2": "11", "monw2": "0", "monh3": "17", "monm3": "0", "mont3": "21", "monw3": "1", "monh4": "21", "monm4": "30", "mont4": "11", "monw4": "0", "tueh1": "7", "tuem1": "30", "tuet1": "19", "tuew1":"1", "tueh2": "9", "tuem2": "0", "tuet2": "11", "tuew2": "0", "tueh3": "17", "tuem3": "0", "tuet3": "21", "tuew3": "1", "tueh4": "21", "tuem4": "30", "tuet4": "11", "tuew4": "0", "wedh1": "7", "wedm1": "30", "wedt1": "19", "wedw1":"1", "wedh2": "9", "wedm2": "0", "wedt2": "11", "wedw2": "0", "wedh3": "17", "wedm3": "0", "wedt3": "21", "wedw3": "1", "wedh4": "21", "wedm4": "30", "wedt4": "11", "wedw4": "0", "thuh1": "7", "thum1": "30", "thut1": "19", "thuw1":"1", "thuh2": "9", "thum2": "0", "thut2": "11", "thuw2": "0", "thuh3": "17", "thum3": "0", "thut3": "21", "thuw3": "1", "thuh4": "21", "thum4": "30", "thut4": "11", "thuw4": "0", "frih1": "7", "frim1": "30", "frit1": "19", "friw1":"1", "frih2": "9", "frim2": "0", "frit2": "11", "friw2": "0", "frih3": "17", "frim3": "0", "frit3": "21", "friw3": "1", "frih4": "21", "frim4": "30", "frit4": "11", "friw4": "0", "sath1": "7", "satm1": "30", "satt1": "19", "satw1":"1", "sath2": "9", "satm2": "0", "satt2": "11", "satw2": "0", "sath3": "17", "satm3": "0", "satt3": "21", "satw3": "1", "sath4": "21", "satm4": "30", "satt4": "11", "satw4": "0", "sunh1": "7", "sunm1": "30", "sunt1": "19", "sunw1":"1", "sunh2": "9", "sunm2": "0", "sunt2": "11", "sunw2": "0", "sunh3": "17", "sunm3": "0", "sunt3": "21", "sunw3": "1", "sunh4": "21", "sunm4": "30", "sunt4": "11", "sunw4": "0"}';


//"monh1": "7", "monm1": "30", "mont1": "19", "monw1": "1", "monh2": "9", "monm2": "0", "mont2": "11", "monw2": "0", "monh3": "12", "monm3": "0", "mont3": "21", "monw3": "1", "monh4": "14", "monm4": "15", "mont4": "11", "monw4": "0", "tueh1": "7", "tuem1": "30", "tuet1": "19", "tueh2": "9", "tuem2": "0", "tuet2": "11", "tueh3": "12", "tuem3": "0", "tuet3": "21", "tueh4": "14", "tuem4": "15", "tuet4": "11", "wedh1": "7", "wedm1": "30", "wedt1": "19", "wedh2": "9", "wedm2": "0", "wedt2": "11", "wedh3": "12", "wedm3": "0", "wedt3": "21", "wedh4": "14", "wedm4": "15", "wedt4": "11", "thuh1": "7", "thum1": "30", "thut1": "19", "thuh2": "9", "thum2": "0", "thut2": "11", "thuh3": "12", "thum3": "0", "thut3": "21", "thuh4": "14", "thum4": "15", "thut4": "11", "frih1": "7", "frim1": "30", "frit1": "19", "frih2": "9", "frim2": "0", "frit2": "11", "frih3": "12", "frim3": "0", "frit3": "21", "frih4": "14", "frim4": "15", "frit4": "11",  "sath1": "7", "satm1": "30", "satt1": "19", "sath2": "9", "satm2": "0", "satt2": "11", "sath3": "12", "satm3": "0", "satt3": "21", "sath4": "14", "satm4": "15", "satt4": "11", "sunh1": "7", "sunm1": "30", "sunt1": "19", "sunh2": "9", "sunm2": "0", "sunt2": "11", "sunh3": "12", "sunm3": "0", "sunt3": "21", "sunh4": "14", "sunm4": "15", "sunt4": "11"}';

$(document).ready(function () {
    // Create Jquery Object from Json Data & turn data in to text value.
    // Load Heating Data from Local Storage and then parse into usable variable as heating_data.
retrievedObject = window.localStorage.getItem('HeatingData');

HeatingData = JSON.parse(retrievedObject);
if (HeatingData == null) {
        HeatingData = JSON.parse(heating_data_load);
    }

    loadUserData(); 
    LoadVehicleData();
    // Update Accounts Page on Click Save Button
    $("#accounts-page-save").click(function () {
        window.localStorage.setItem("UDlogin", UDlogin);
        window.localStorage.setItem("UDpassword", UDpassword);
        update_input_fields();
        navigator.notification.alert(
'Account details saved.',  // message
alertDismissed,         // callback
'Swift Command',            // title
'Done'                  // buttonName
);
    }); 
    
    // Update Alerts Page on Click Save Button <-- Currently this is not activated as not able to change via App
    $("#alerts-page-save").click(function () {
        var json_text1 = JSON.stringify($("#mobile-number-alerts2").val());
        test_data.mob_sms_alert = json_text1;
        $("#mobile-number-alerts").val($("#mobile-number-alerts2").val());

        var json_text2 = JSON.stringify($("#email-notification2").val());
        test_data.email_alert = json_text2;
        $("#email-notification").val($("#email-notification2").val());

        update_input_fields();
    });
});

function LoadVehicleData() {
    VDSerialNo = window.localStorage.getItem("VDSerialNo");
    if ((VDSerialNo != null) && (VDSerialNo != "")) {
        vanstored = "yes";  // carry on and load rest of data.
    } else {
        vanstored = "no";
    };
    VDMake = window.localStorage.getItem("VDMake");
    VDModelRange = window.localStorage.getItem("VDModelRange");
    VDModel = window.localStorage.getItem("VDModel");
    VDYOM = window.localStorage.getItem("VDYOM");
    VDAssetID = window.localStorage.getItem("VDAssetID");
    VDBarCode = window.localStorage.getItem("VDBarCode");
    VDDealerID = window.localStorage.getItem("VDDealerID");
    VDName = window.localStorage.getItem("VDName");
    VDHouse_Number_or_Name = window.localStorage.getItem("VDHouse_Number_or_Name");
    VDStreet_Address1 = window.localStorage.getItem("VDStreet_Address1");
    VDStreet_Address2 = window.localStorage.getItem("VDStreet_Address2");
    VDStreet_Address3 = window.localStorage.getItem("VDStreet_Address3");
    VDTown_or_City = window.localStorage.getItem("VDTown_or_City");
    VDCounty = window.localStorage.getItem("VDCounty");
    VDPostCode = window.localStorage.getItem("VDPostCode");
    VDWebSite = window.localStorage.getItem("VDWebSite");
    vDPhone = window.localStorage.getItem("vDPhone");
    VDPhone2 = window.localStorage.getItem("VDPhone2");
    VDEmail1 = window.localStorage.getItem("VDEmail1");
    VDEmail2 = window.localStorage.getItem("VDEmail2");
    VDLat = window.localStorage.getItem("VDLat");
    VDLong = window.localStorage.getItem("VDLong");
    VDIMEI = window.localStorage.getItem("VDIMEI");
    VDPT1SoftVer = window.localStorage.getItem("VDPT1SoftVer");
    VDCPSWVer = window.localStorage.getItem("VDCPSWVer");
    VDPSUSWVer = window.localStorage.getItem("VDPSUSWVer");
    if (VDIMEI == null) {
        VDIMEI = 0;
    };
    if (VDPT1SoftVer == null) {
        VDPT1SoftVer = 0;
    };
    if (VDCPSWVer == null) {
        VDCPSWVer = 0;
    };
    if (VDPSUSWVer == null) {
        VDPSUSWVer = 0;
    };
    UpdateVehicleDataDisplay();
}

function ClearVehicleData() {
    VDSerialNo = 0;
    VDMake = "";
    VDModelRange = "";
    VDModel = "";
    VDYOM = "";
    VDAssetID = "";
    VDBarCode = 0;
    VDDealerID = "";
    VDName = "";
    VDHouse_Number_or_Name = "";
    VDStreet_Address1 = "";
    VDStreet_Address2 = "";
    VDStreet_Address3 = "";
    VDTown_or_City = "";
    VDCounty = "";
    VDPostCode = "";
    VDWebSite = "";
    vDPhone = "";
    VDPhone2 = "";
    VDEmail1 = "";
    VDEmail2 = "";
    VDLat = "";
    VDLong = "";
    VDIMEI = 0;
    VDPT1SoftVer = 0;
    VDCPSWVer = 0;
    VDPSUSWVer = 0;
    SaveVehicleData();
    ClearRemoteAppButtonValues();
    // Below section clears out all Graphing data and returns user back to reload information and resets buttons
    $("#gethistory").removeClass('ui-disabled');
    DataLoaded = "false";
    $('#drp_autogen0').text("Select date range...");
    $(".calendarDatePicker").attr('src', "images/Graph/Graph_date_picker_off.png");
    $(".graphbutton").attr('src', "images/Graph/Graph_create_off.png");
    RemoveAllChartData;
    DestroyAllCharts();
    BlockGraphs();
}

function ClearRemoteAppButtonValues() {
    // below code clears all transmition status variables
    RApump = 0;           // 1 on 0 off  is RApump on
    RAbattSel = 0;        // 1 = vehicle 0 = leisure which battery is selected to RApower caravan
    RAlights = 0;         // 1 on 0 off  
    RAawnLight = 0;       // 1 on 0 off
    RAfill_heaters = 0;   // 1 on 0 off (is dependant upon ID 134 switch 7) - Motorhome = Tank heater, Caravan = Tank Fill
    RAengineR = 0;        // 1 yes 0 no  is engine running
    RAmains = 0;          // 1 yes 0 no  is RAmains on
    RApower = 0;
    RAdim1Status = 0;     // 1 on 0 off
    RAdim2Status = 0;     // 1 on 0 off
    RAdim1Level = 0;      // current % level
    RAdim2Level = 0;      // current % level
    RABTPair = 0;         // 1 yes 0 no  is bluetooth pairing active
    RAfillProgress = 0;   // 1 yes 0 no  tank fill is currently operating Lower Nibble (1 or 0)
    RAheaterBoost = 0;    // 1 = yes. 0 = no  Upper nibble (10000 or 000000)
    RAsolState = 0;       // Which source is Solar RAcharging 0 = leisure, 1 = vehicle
    RAsolOn = 0;          // 1 yes 0 no is solar currently RAcharging (A>100mA)
    RAWFrost = 0;      // Frost warning active 0 = off, 1 = less <0 deg C with water in RAtanks
    RAWVBatt = 0;         // Vehicle Voltage warning 0 = off,1=(<11.3), 2=(<10.9), 3=(>15.4)
    RAWLBatt = 0;         // Leisure Voltage warning 0 = off, 1 =(<11.3), 2 =(<10.9), 3=(>15.4)
    RAWFWL = 0;           // Fresh Level Warning 0 = off, 1= < 25%
    RAWWWL = 0;           // Waste Level Warning 0 = off, 1 = 100%
    RAWS1 = 0;            // Step warning buzzer 1 = step not in, engine running
    RAWS2 = 0;            // RAmains warning buzzer 1  RAmains on, engine running
    RAFWaterL = 0;        // Fresh water level 0-100%
    RAWWaterL = 0;        // Waste water level 0-100%
    ExtTL = 0;          // External Temperature Low Byte (change values to use Truma Kelvin Method)
    ExtTH = 0;          // External Temperature High Byte (change values to use Truma Kelvin Method)
    IntTL = 0;          // Internal Temperature Low Byte (change values to use Truma Kelvin Method)
    IntTH = 0;          // Internal Temperature High Byte (change values to use Truma Kelvin Method)
    RAPSUSerial = 101;    // PSU Software Number - Sent to Control Panel i.e. 101
    RAExtTemperature = 0;
    RAIntTemperature = 0;
    RAACLimit = 4;        // AC Limit setting returned from PSU
    // Below are test variables used to check temperatures before we write them to the real variables.
    testExtTL = 0;          // External Temperature Low Byte (change values to use Truma Kelvin Method)
    testExtTH = 0;          // External Temperature High Byte (change values to use Truma Kelvin Method)
    testIntTL = 0;          // Internal Temperature Low Byte (change values to use Truma Kelvin Method)
    testIntTH = 0;          // Internal Temperature High Byte (change values to use Truma Kelvin Method)
    testRAExtTemperature = 0;
    testRAIntTemperature = 0;
    RAVBattV = 0;         // Vehicle voltage (132 = 13.2v)
    RALBattV = 0;         // Leisure voltage (132 = 13.2v)
    RAbattAmp = 0;        // Current reading (21 = 2.1A)
    RAbattAState = 0;     // 0 = disRAcharging, 1 = RAcharging
    RAsolAmp = 0;         // Current reading (21 = 2.1A)
    RAACAmps = 0;         // Current reading (21 = 2.1A) - RAmains Supply
    RAhumidity = 0;       // RAhumidity 0 - 100 % scale
    RAentrylight = 0;     //  0 = off 1 = on
    RAstepAuto = 0;           // Step automation Setting 0=none,1=lock,2=unlock,3=both
    RAstepTime = 0;           // Step run time (approx 20th second), 0-50 (default is 30)
    RAawnLightAutomation = 0; // Select Awning light automation, 0 =none,1=lock,2=unlock,3=both
    RAawnTime = 0;            // Awning light time 0-60 seconds  0 to 150s 
    RAsolarTo = 0;            // Solar charge to, 0=leisure, 1=vehicle, 2=smart
    RAcharging = 0;           // RAcharging mode 0=normal, 1=smart
    RAledPwm = 0;             // LED PWM (low,normal,high) 0=low,1=normal,2=high
    RAvehicleType = 0;        // Vehicle type setting 0=CV001 (Caravan), 1 = MH001 (Motorhome), 2 = unknown type no data loaded.
    RAkeyBeep = 0;        // 0=off 1 = on -- Key beep on/off
    RAbackLightTime = 0;  // 0=permanent, 0-200seconds Backlight on time
    RAWAlarm = 0;         // 0=off 1 = on - water level alarms on/off
    RALEDDim = 0;         // 0=permanent, 0-200seconds CP LED dim out time
    RATHeaters = 0;        // Motorhome Tank Heaters fitted 0 = no, 1 = yes.
    RAtrigMode = 0;       // 0=Alarm, 1 = engine = Tracker trigger mode
    RAheatingMode = 0;    // Heating mode 0=manual, 1 = Timer, 2 = Remote
    RAtanks = 0;          // 0=none,1=fresh,2=waste,3=both RAtanks Enabled
    RAElectric = 0;       // 0=off, 1=1KW, 2=2KW, 3=3KW
    RAGas = 0;            // 0=off, 1=on (Use Gas)
    RAHeat = 0;           // 0 = none,1 = Alde, 2 = Truma1
    RACool = 0;           // 0 = none, 1 = Truma2, 2 = Truma3
    RAFridge = 0;         // 0 = none, 1 = Dometic, 2 = Thetford 
    RAATC = 0;            // 0 = none, 1 =Al-Ko1, 2 = Al-Ko2
    RAEnroute = 0;           // 0 = none
    RAMod1 = 0;           // 0 = none
}

function SaveVehicleData() {
    window.localStorage.setItem("VDSerialNo", VDSerialNo);
    window.localStorage.setItem("VDMake", VDMake);
    window.localStorage.setItem("VDModelRange", VDModelRange);
    window.localStorage.setItem("VDModel", VDModel);
    window.localStorage.setItem("VDYOM", VDYOM);
    window.localStorage.setItem("VDAssetID", VDAssetID);
    window.localStorage.setItem("VDBarCode", VDBarCode);
    window.localStorage.setItem("VDDealerID", VDDealerID);
    window.localStorage.setItem("VDName", VDName);
    window.localStorage.setItem("VDHouse_Number_or_Name", VDHouse_Number_or_Name);
    window.localStorage.setItem("VDStreet_Address1", VDStreet_Address1);
    window.localStorage.setItem("VDStreet_Address2", VDStreet_Address2);
    window.localStorage.setItem("VDStreet_Address3", VDStreet_Address3);
    window.localStorage.setItem("VDTown_or_City", VDTown_or_City);
    window.localStorage.setItem("VDCounty", VDCounty);
    window.localStorage.setItem("VDPostCode", VDPostCode);
    window.localStorage.setItem("VDWebSite", VDWebSite);
    window.localStorage.setItem("vDPhone", vDPhone);
    window.localStorage.setItem("VDPhone2", VDPhone2);
    window.localStorage.setItem("VDEmail1", VDEmail1);
    window.localStorage.setItem("VDEmail2", VDEmail2);
    window.localStorage.setItem("VDLat", VDLat);
    window.localStorage.setItem("VDLong", VDLong);
    window.localStorage.setItem("VDIMEI", VDIMEI);
    window.localStorage.setItem("VDPT1SoftVer", VDPT1SoftVer);
    window.localStorage.setItem("VDCPSWVer", VDCPSWVer);
    window.localStorage.setItem("VDPSUSWVer", VDPSUSWVer);
    UpdateVehicleDataDisplay();
}

function UpdateVehicleDataDisplay() {

    if (vanstored == "yes") {
        showSinglePage();
        selected_vehicle.innerHTML = 
     '<b>Selected Vehicle</b><br/><b>' + VDMake + '</b>' +
    ' - ' + VDModel + ' - ' +
    VDModelRange + ' - ' + VDYOM + '<br/><b> Serial No: ' + VDSerialNo + '</b>';

    } else {
        // do something else

    }
    update_input_fields();  // Update input fields and implement masking so formatting is correct

};

function loadUserData()
{
    UDlogin = window.localStorage.getItem("UDlogin");
    UDpassword = window.localStorage.getItem("UDpassword");
    if (((UDlogin != null) && (UDlogin != "")) && ((UDpassword != null) && (UDpassword != ""))) {
        // Carryon & load rest of data.
    } else {
        return;
    };
    UDtitle = window.localStorage.getItem("UDtitle");
    UDFirst_Name = window.localStorage.getItem("UDFirst_Name");
    UDSurname = window.localStorage.getItem("UDSurname");
    UDHouse_Number_or_Name = window.localStorage.getItem("UDHouse_Number_or_Name");
    UDStreet_Address1 = window.localStorage.getItem("UDStreet_Address1");
    UDStreet_Address2 = window.localStorage.getItem("UDStreet_Address2");
    UDStreet_Address3 = window.localStorage.getItem("UDStreet_Address3");
    UDTown_or_City = window.localStorage.getItem("UDTown_or_City");
    UDCounty = window.localStorage.getItem("UDCounty");
    UDPostCode = window.localStorage.getItem("UDPostCode");
    UDHome_Phone = window.localStorage.getItem("UDHome_Phone");
    UDMobile_Phone = window.localStorage.getItem("UDMobile_Phone");
    UDMobile_Alerts = window.localStorage.getItem("UDMobile_Alerts");
    UDEmail_Alerts = window.localStorage.getItem("UDEmail_Alerts");
    UpdateUserDataDisplay()
};

function ClearUserData() {
    // We should not clear Login & Password here that is controlled by the user on accounts page.
    // This function is called if either the login or password are deleted.
    UDtitle = "";
    UDFirst_Name = "";
    UDSurname = "";
    UDHouse_Number_or_Name = "";
    UDStreet_Address1 = "";
    UDStreet_Address2 = "";
    UDStreet_Address3 = "";
    UDTown_or_City = "";
    UDCounty = "";
    UDPostCode = "";
    UDHome_Phone = "";
    UDMobile_Phone = "";
    UDMobile_Alerts = "";
    UDEmail_Alerts = "";
    SaveUserData();
};

function SaveUserData() {

    window.localStorage.setItem("UDtitle", UDtitle);
    window.localStorage.setItem("UDFirst_Name", UDFirst_Name);
    window.localStorage.setItem("UDSurname", UDSurname);
    window.localStorage.setItem("UDHouse_Number_or_Name", UDHouse_Number_or_Name);
    window.localStorage.setItem("UDStreet_Address1", UDStreet_Address1);
    window.localStorage.setItem("UDStreet_Address2", UDStreet_Address2);
    window.localStorage.setItem("UDStreet_Address3", UDStreet_Address3);
    window.localStorage.setItem("UDTown_or_City", UDTown_or_City);
    window.localStorage.setItem("UDCounty", UDCounty);
    window.localStorage.setItem("UDPostCode", UDPostCode);
    window.localStorage.setItem("UDHome_Phone", UDHome_Phone);
    window.localStorage.setItem("UDMobile_Phone", UDMobile_Phone);
    window.localStorage.setItem("UDMobile_Alerts", UDMobile_Alerts);
    window.localStorage.setItem("UDEmail_Alerts", UDEmail_Alerts);
    //After new User Data is loaded or saved we need to update the display as below.
    UpdateUserDataDisplay();
}

function UpdateUserDataDisplay() {
    $('#UDlogin').val(UDlogin);
    $('#UDpassword').val(UDpassword);
    $('#UDtitle').val(UDtitle);
    $('#UDFirst_Name').val(UDFirst_Name);
    $('#UDSurname').val(UDSurname);
    $('#UDHouse_Number_or_Name').val(UDHouse_Number_or_Name);
    $('#UDStreet_Address1').val(UDStreet_Address1); 
    $('#UDStreet_Address2').val(UDStreet_Address2);
    $('#UDStreet_Address3').val(UDStreet_Address3);
    $('#UDTown_or_City').val(UDTown_or_City);
    $('#UDCounty').val(UDCounty);
    $('#UDPostCode').val(UDPostCode);
    $('#UDHome_Phone').val(UDHome_Phone); 
    $('#UDMobile_Phone').val(UDMobile_Phone);
    $('#UDMobile_Alerts').val(UDMobile_Alerts);
    $('#UDEmail_Alerts').val(UDEmail_Alerts);

};