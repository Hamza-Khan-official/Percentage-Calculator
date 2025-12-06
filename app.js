
// function  total_marks() {

// }




function check() {

    let input_name = document.getElementById("input_name").value;
    console.log(input_name);


    var sub1 = Number(document.getElementById("sub1").value);
    var sub2 = Number(document.getElementById("sub2").value);
    var sub3 = Number(document.getElementById("sub3").value);
    var sub4 = Number(document.getElementById("sub4").value);
    var sub5 = Number(document.getElementById("sub5").value);

    var obtainedMarks = sub1 + sub2 + sub3 + sub4 + sub5;
    console.log(obtainedMarks);

    let totalMarks = 500;
    var input_Percentage = (obtainedMarks / totalMarks) * 100;


    // reult for ui


    var clg = "";


    if (input_Percentage <= 99 && input_Percentage >= 85) {
        clg = `${input_name}, Your Percentage is ${input_Percentage.toFixed(2)}%. Grade: A+`;

    } else if (input_Percentage < 85 && input_Percentage >= 70) {
        clg = `${input_name}, Your Percentage is ${input_Percentage.toFixed(2)}%. Grade: A`;

    } else if (input_Percentage < 70 && input_Percentage >= 60) {
        clg = `${input_name}, Your Percentage is ${input_Percentage.toFixed(2)}%. Grade: B`;

    } else if (input_Percentage < 60 && input_Percentage >= 50) {
        clg = `${input_name}, Your Percentage is ${input_Percentage.toFixed(2)}%. Grade: C`;

    } else if (input_Percentage < 50 && input_Percentage >= 40) {
        clg = `${input_name}, Your Percentage is ${input_Percentage.toFixed(2)}%. Grade: D`;

    } else if (input_Percentage < 40 && input_Percentage >= 0) {
        clg = `${input_name}, Your Percentage is ${input_Percentage.toFixed(2)}%. Fail`;

    } else {
        clg = "Invalid Percentage!";
    }


    document.getElementById('result').value = clg;
}

function resetFilters(){
    window.location.reload();
}