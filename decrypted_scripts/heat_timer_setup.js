// Load options and setup heat timer switches
// Load preset selected options based on (pretend loaded data).
// All heat timer on click functions are based below.
var switch_number = 4;
var temporarySendBuffer1 = new Uint8Array(MESSAGE_LENGTH);
var temporarySendBuffer2 = new Uint8Array(MESSAGE_LENGTH);
var temporarySendBuffer3 = new Uint8Array(MESSAGE_LENGTH);
var temporarySendBuffer4 = new Uint8Array(MESSAGE_LENGTH);
var temporarySendBuffer5 = new Uint8Array(MESSAGE_LENGTH);

var html = ""; // Html required to be global variable to be accessible in create_timers function.

$(document).on("pagecreate", "#heating", function (event) {
    


    });
