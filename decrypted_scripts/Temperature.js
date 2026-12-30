// Populate and load internal/external temperatures and humidity and update DOM elements with values.


function load_internal_external_temp(page,internal,humid,external) {
    var internal_humidity = humidity;
    var internal_temp = IntTemperature;
    var external_temp = ExtTemperature;

    document.getElementById("int_temp" + page).innerHTML = internal_temp;
    document.getElementById("int_humidity" + page).innerHTML = humidity;
    document.getElementById("ext_temp" + page).innerHTML = external_temp;

    if (internal_temp <= 15) {
        $('#int_temp_block' + page).css('background-color', '#00ffff');
    }
    else
        if (internal_temp > 15 && internal_temp <= 21) {
            $('#int_temp_block' + page).css('background-color', 'orange');
        }
        else {
            $('#int_temp_block' + page).css('background-color', 'orangered');
        }

    if (external_temp <= 15) {
        $('#ext_temp_block' + page).css('background-color', '#00ffff');
    }
    else
        if (external_temp > 15 && external_temp <= 21) {
            $('#ext_temp_block' + page).css('background-color', 'orange');
        }
        else {
            $('#ext_temp_block' + page).css('background-color', 'orangered');
        }
};

function refresh_internal_external_temp(page) {
    // int & ext temps + humidity are over two pages - hence two different ID's for each item to be updated
    // heater page ID's = ("internal_temp", "internal_humidity", "external_temp")
    // water page ID's = ("int_temp", "int_humidity", "ext_temp")
    // temporary load values for int & ext temp to be changed once low and high bit are known.
    var internal_humidity = humidity;
    var internal_temp = IntTemperature;
    var external_temp = ExtTemperature;

    document.getElementById("int_temp" + page).innerHTML = internal_temp;
    document.getElementById("int_humidity" + page).innerHTML = humidity;
    document.getElementById("ext_temp" + page).innerHTML = external_temp;


    if (internal_temp <= 15) {
        $('#int_temp_block' + page).css('background-color', '#00ffff');
    }
    else
        if (internal_temp > 15 && internal_temp <= 21) {
            $('#int_temp_block' + page).css('background-color', 'orange');
        }
        else {
            $('#int_temp_block' + page).css('background-color', 'orangered');
        }


    if (external_temp <= 15) {
        $('#ext_temp_block' + page).css('background-color', '#00ffff');
    }
    else
        if (external_temp > 15 && external_temp <= 21) {
            $('#ext_temp_block' + page).css('background-color', 'orange');
        }
        else {
            $('#ext_temp_block' + page).css('background-color', 'orangered');
        }

    if (humidity < 11) {
        $(".int_humidity_block" + page).attr('src', "images/water/humidity10.png");
    }
    else if (humidity < 21) {
        $(".int_humidity_block" + page).attr('src', "images/water/humidity20.png");
    }
    else if (humidity < 31) {
        $(".int_humidity_block" + page).attr('src', "images/water/humidity30.png");
    }
    else if (humidity < 41) {
        $(".int_humidity_block" + page).attr('src', "images/water/humidity40.png");
    }
    else if (humidity < 51) {
        $(".int_humidity_block" + page).attr('src', "images/water/humidity50.png");
    }
    else if (humidity < 61) {
        $(".int_humidity_block" + page).attr('src', "images/water/humidity60.png");
    }
    else if (humidity < 71) {
        $(".int_humidity_block" + page).attr('src', "images/water/humidity70.png");
    }
    else if (humidity < 81) {
        $(".int_humidity_block" + page).attr('src', "images/water/humidity80.png");
    }
    else if (humidity < 91) {
        $(".int_humidity_block" + page).attr('src', "images/water/humidity90.png");
    } else {
        $(".int_humidity_block" + page).attr('src', "images/water/humidity100.png");
    }

};