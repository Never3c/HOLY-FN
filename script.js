function calculateBMI() {
    const weight = document.getElementById("weight").value;
    const height = document.getElementById("height").value;

    if (weight === "" || height === "") {
        document.getElementById("result").innerText = "Fyll i alla fält.";
        return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    let category = "";

    if (bmi < 18.5) {
        category = "Undervikt";
    } else if (bmi < 25) {
        category = "Normalvikt";
    } else if (bmi < 30) {
        category = "Övervikt";
    } else {
        category = "Fetma";
    }

    document.getElementById("result").innerText =
        `Ditt BMI är ${bmi.toFixed(1)} (${category})`;
}
