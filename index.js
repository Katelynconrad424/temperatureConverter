// Converting Fahrenheit to Celsius
function convertToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

// Describing the temperature
function describeTemperature(fahrenheit) {
  const celsius = convertToCelsius(fahrenheit);
  if (celsius < 0) {
    return "very cold🥶";
  } else if (celsius < 20) {
    return "cold😰";
  } else if (celsius < 30) {
    return "warm🌤️";
  } else if (celsius < 40) {
    return "hot🥵";
  } else {
    // celsius >= 40
    return "very hot🥵🫠!!!";
  }
}

// Tell the user to input a temperature in Fahrenheit
const fahrenheitInput = prompt("Please enter the temperature in Fahrenheit:");

// Have to convert the input to a number (**** got stuck on this btw so i looked it up ****)
const fahrenheit = parseFloat(fahrenheitInput);

// Checking to see if the input is a valid number
if (!isNaN(fahrenheit)) {
  const celsius = convertToCelsius(fahrenheit);
  const description = describeTemperature(fahrenheit);
  alert(
    `The equivalent temperature in Celsius is ${celsius.toFixed(
      2
    )}°C. It feels ${description}.`
  );
} else {
  alert(
    "Oops! That doesn't seem to be a valid number. Please enter a valid temperature."
  );
}
