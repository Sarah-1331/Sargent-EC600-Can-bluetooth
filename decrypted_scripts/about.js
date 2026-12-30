// About page controller

$("#about").on("pagecreate", function (event) {
    appsoftwareupdate();
});

function appsoftwareupdate() {
    app_details.innerHTML = '';
    app_details.innerHTML = '<h4>Version ' + AppVersionNo + '</h4>';
}

function apphardwareupdate() {
    van_details.innerHTML = '';
    van_details.innerHTML = 'Hardware Version = ' + VDCPSWVer + '-' + VDPSUSWVer + '-' + VDPT1SoftVer + '-' + VDAssetID +
                            '<br/>EC630 Serial Number = ' + VDBarCode +
                            '<br/>Com Serial Number = ' + VDIMEI;
}