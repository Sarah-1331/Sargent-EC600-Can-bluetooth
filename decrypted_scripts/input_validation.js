// Create input masking and validation (to be added) - also update input fields when called

function update_input_fields() {
    $("#date").mask("99/99/9999", { placeholder: "mm/dd/yyyy" });
    $("#timer1").mask("99:99", { placeholder: "HH/mm" });
    $("#mobile-number-alerts1").mask("(99999) 999999");
    $("#mobile-number-alerts2").mask("(99999) 999999");

};