$(document).ready(function () {

    $("#calculateBtn").click(function () {

        let hours = parseFloat($("#hours").val());
        let rate = parseFloat($("#rate").val());

        if (isNaN(hours) || hours <= 0) {
            $("#hoursError").show();
            $("#total").val("");
            return;
        }

        $("#hoursError").hide();

        let total = hours * rate;

        $("#total").val(total.toFixed(2));
    });

});