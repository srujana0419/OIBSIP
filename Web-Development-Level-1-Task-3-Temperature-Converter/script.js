
// TEMPORA — Temperature Converter

const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");

const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");
const resetBtn = document.getElementById("resetBtn");

const result = document.getElementById("result");
const resultDescription = document.getElementById("resultDescription");

// Convert temperature
function convertTemperature(value, from, to) {
    let celsius;

    // First convert to Celsius
    if (from === "C") {
        celsius = value;
    } else if (from === "F") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    // Then convert to selected unit
    if (to === "C") {
        return celsius;
    } else if (to === "F") {
        return (celsius * 9 / 5) + 32;
    } else {
        return celsius + 273.15;
    }
}

// Display result
function convert() {
    const value = Number(temperatureInput.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    if (temperatureInput.value.trim() === "" || !Number.isFinite(value)) {
        result.textContent = "Invalid input";
        resultDescription.textContent = "Please enter a valid temperature.";
        return;
    }

    // Check absolute zero
    const minimum = {
        C: -273.15,
        F: -459.67,
        K: 0
    };

    if (value < minimum[from]) {
        result.textContent = "Invalid temperature";
        resultDescription.textContent = "Temperature cannot be below absolute zero.";
        return;
    }

    const converted = convertTemperature(value, from, to);
    const formatted = Number(converted.toFixed(2));

    result.textContent = `${formatted} °${to}`;
    resultDescription.textContent =
        `${value} °${from} converted successfully.`;
}

// Convert button
convertBtn.addEventListener("click", convert);

// Press Enter to convert
temperatureInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        convert();
    }
});

// Swap units
swapBtn.addEventListener("click", () => {
    const previousUnit = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = previousUnit;

    if (temperatureInput.value.trim() !== "") {
        convert();
    }
});

// Reset converter
resetBtn.addEventListener("click", () => {
    temperatureInput.value = "";
    fromUnit.value = "C";
    toUnit.value = "F";

    result.textContent = "--";
    resultDescription.textContent = "Your result will appear here.";
});
