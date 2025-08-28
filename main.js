// The following line of code states that kelvin is equal to 293, which will remain a constant value and will not change.
const kelvin = 293;

// The following line of code states that celius is equal to kelvin minus 273 degrees. (This is stored in a variable as such).
const celsius = kelvin - 273;

// The following formula creates a variable that makes farenheit equal to degrees celsius times an equation of 9 divided by 5 and then adding 32, in order of mathematical operations...We then use the math object math.floor to round the answer to the nearest whole number
const farenheit = Math.floor(celsius * (9 / 5) + 32);
console.log(`The temperature is ${farenheit} degrees Fahrenheit.`);

// The following can be used to convert Celsius to the Newton scale:
const newton = Math.floor(celsius * (33 / 100));
console.log(`The temperature is  ${newton} degrees Newton.`)
