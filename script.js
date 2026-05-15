// Get DOM elements
const temperatureInput = document.getElementById('temperature');
const unitRadios = document.querySelectorAll('input[name="unit"]');
const convertBtn = document.getElementById('convertBtn');
const resetBtn = document.getElementById('resetBtn');
const resultContainer = document.getElementById('resultContainer');
const errorMessage = document.getElementById('errorMessage');
const celsiusResult = document.getElementById('celsiusResult');
const fahrenheitResult = document.getElementById('fahrenheitResult');
const kelvinResult = document.getElementById('kelvinResult');

// Temperature conversion functions
const conversions = {
    celsiusToCelsius: (c) => c,
    celsiusToFahrenheit: (c) => (c * 9/5) + 32,
    celsiusToKelvin: (c) => c + 273.15,
    
    fahrenheitToCelsius: (f) => (f - 32) * 5/9,
    fahrenheitToFahrenheit: (f) => f,
    fahrenheitToKelvin: (f) => (f - 32) * 5/9 + 273.15,
    
    kelvinToCelsius: (k) => k - 273.15,
    kelvinToFahrenheit: (k) => (k - 273.15) * 9/5 + 32,
    kelvinToKelvin: (k) => k
};

// Validate input
function validateInput(value) {
    errorMessage.textContent = '';
    
    if (value === '') {
        errorMessage.textContent = 'Please enter a temperature value';
        return false;
    }
    
    if (isNaN(value)) {
        errorMessage.textContent = 'Please enter a valid number';
        return false;
    }
    
    // Check if Kelvin input is not negative
    const selectedUnit = document.querySelector('input[name="unit"]:checked').value;
    if (selectedUnit === 'kelvin' && parseFloat(value) < 0) {
        errorMessage.textContent = 'Kelvin temperature cannot be negative (absolute zero is 0 K)';
        return false;
    }
    
    return true;
}

// Round to 2 decimal places
function roundTo(value, decimals = 2) {
    return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

// Perform conversion
function performConversion() {
    const inputValue = temperatureInput.value;
    
    if (!validateInput(inputValue)) {
        resultContainer.style.display = 'none';
        resetBtn.style.display = 'none';
        return;
    }
    
    const temp = parseFloat(inputValue);
    const selectedUnit = document.querySelector('input[name="unit"]:checked').value;
    
    // Convert input to Celsius first
    let celsius;
    if (selectedUnit === 'celsius') {
        celsius = temp;
    } else if (selectedUnit === 'fahrenheit') {
        celsius = conversions.fahrenheitToCelsius(temp);
    } else if (selectedUnit === 'kelvin') {
        celsius = conversions.kelvinToCelsius(temp);
    }
    
    // Convert from Celsius to all units
    const fahrenheit = conversions.celsiusToFahrenheit(celsius);
    const kelvin = conversions.celsiusToKelvin(celsius);
    
    // Display results with proper formatting
    celsiusResult.textContent = roundTo(celsius) + ' °C';
    fahrenheitResult.textContent = roundTo(fahrenheit) + ' °F';
    kelvinResult.textContent = roundTo(kelvin) + ' K';
    
    // Show results
    resultContainer.style.display = 'block';
    resetBtn.style.display = 'block';
    
    // Clear error message
    errorMessage.textContent = '';
}

// Reset form
function resetForm() {
    temperatureInput.value = '';
    resultContainer.style.display = 'none';
    resetBtn.style.display = 'none';
    errorMessage.textContent = '';
    temperatureInput.focus();
}

// Event listeners
convertBtn.addEventListener('click', performConversion);
resetBtn.addEventListener('click', resetForm);

// Allow Enter key to convert
temperatureInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performConversion();
    }
});

// Clear error message when user starts typing
temperatureInput.addEventListener('input', () => {
    if (errorMessage.textContent) {
        errorMessage.textContent = '';
    }
});

// Real-time conversion as user changes unit
unitRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        if (temperatureInput.value && validateInput(temperatureInput.value)) {
            performConversion();
        }
    });
});

// Focus on input when page loads
window.addEventListener('load', () => {
    temperatureInput.focus();
});
