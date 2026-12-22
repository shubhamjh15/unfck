import { err, values as V, type Case, type Suite } from "../types";

/** expected 1 FROM = X TO for each pair */
const pair: Record<string, [number, string]> = {
  "cm-to-inches": [2.54, "1 in"], "inches-to-cm": [1, "2.54 cm"], "meters-to-feet": [0.3048, "1 ft"], "feet-to-meters": [1, "0.3048 m"],
  "km-to-miles": [1.609344, "1 mi"], "miles-to-km": [1, "1.609344 km"], "mm-to-inches": [25.4, "1 in"], "inches-to-mm": [1, "25.4 mm"],
  "feet-to-cm": [1, "30.48 cm"], "yards-to-meters": [1, "0.9144 m"], "meters-to-yards": [0.9144, "1 yd"], "kg-to-lbs": [0.45359237, "1 lb"],
  "lbs-to-kg": [1, "0.45359237 kg"], "grams-to-ounces": [28.349523125, "1 oz"], "ounces-to-grams": [1, "28.34952313 g"], "stone-to-kg": [1, "6.35029318 kg"],
  "kg-to-stone": [6.35029318, "1 st"], "grams-to-tola": [11.6638038, "1 tola"], "celsius-to-fahrenheit": [100, "212 \u00b0F"], "fahrenheit-to-celsius": [32, "0 \u00b0C"],
  "celsius-to-kelvin": [0, "273.15 K"], "kelvin-to-celsius": [0, "-273.15 \u00b0C"], "liters-to-gallons": [3.785411784, "1 gal"], "gallons-to-liters": [1, "3.785411784 L"],
  "ml-to-oz": [29.5735295625, "1 fl oz"], "oz-to-ml": [1, "29.57352956 mL"], "liters-to-quarts": [0.946352946, "1 qt"], "cubic-meters-to-cubic-feet": [1, "35.31466672 ft\u00b3"],
  "sqm-to-sqft": [1, "10.76391042 ft\u00b2"], "sqft-to-sqm": [1, "0.09290304 m\u00b2"], "acres-to-hectares": [1, "0.4046856422 ha"], "hectares-to-acres": [1, "2.471053815 ac"],
  "acres-to-sqft": [1, "43,560 ft\u00b2"], "guntha-to-sqft": [1, "1,089 ft\u00b2"], "kmh-to-mph": [1.609344, "1 mph"], "mph-to-kmh": [1, "1.609344 km/h"], "knots-to-kmh": [1, "1.852 km/h"],
  "ms-to-kmh": [1, "3.6 km/h"], "mb-to-gb": [1000, "1 GB"], "gb-to-mb": [1, "1,000 MB"], "gb-to-gib": [1, "0.9313225746 GiB"], "mbps-to-mbs": [8, "1 MB"],
  "psi-to-bar": [14.503773773, "1 bar"], "bar-to-psi": [1, "14.50377377 psi"], "calories-to-kilojoules": [1, "4.184 kJ"], "kilojoules-to-calories": [4.184, "1 kcal"],
  "hp-to-kw": [1, "0.7456998716 kW"], "kw-to-hp": [1, "1.34102209 hp"], "degrees-to-radians": [180, "3.141592654 rad"], "radians-to-degrees": [Math.PI, "180 \u00b0"],
  "cups-to-ml": [1, "240 mL"], "tablespoons-to-ml": [1, "14.78676478 mL"], "mpg-to-l100km": [235.214583333 / 10, "10 L/100 km"],
};

const pairCases: Suite = Object.fromEntries(
  Object.entries(pair).map(([id, [val, exp]]): [string, Case[]] => {
    return [id, [
      { name: `converts ${val}`, input: { values: { value: val } }, check: (o) => {
        // the headline is rounded to 6 figures; the full precision sits in "More decimals" when it differs
        const full = o.stats?.find((s) => s.label === "More decimals")?.value ?? o.stats?.[0].value;
        const head = o.stats?.[0].value ?? "";
        const num = (s: string) => Number(s.split(" ")[0].replace(/,/g, ""));
        if (full !== exp) return `got ${full}, expected ${exp}`;
        return Math.abs(num(head) - num(exp)) <= Math.abs(num(exp)) * 5e-6 ? undefined : `headline ${head} is not ${exp} rounded`;
      } },
      err({ values: { value: "abc" } }),
    ]];
  }),
);

export const suite: Suite = {
  ...pairCases,
  "length-converter": [V({ value: 1, from: "mi", to: "ft" }, "1 mi =", "5,280 ft"), err({ values: { value: "", from: "m", to: "ft" } })],
  "weight-converter": [V({ value: 1, from: "kg", to: "g" }, "1 kg =", "1,000 g")],
  "temperature-converter": [V({ value: -40, from: "C", to: "F" }, "-40 \u00b0C =", "-40 \u00b0F"), err({ values: { value: -300, from: "C", to: "K" } })],
  "area-converter": [V({ value: 1, from: "km2", to: "ha" }, "1 km\u00b2 =", "100 ha")],
  "volume-converter": [V({ value: 1, from: "gal_uk", to: "l" }, "1 UK gal =", "4.54609 L")],
  "speed-converter": [V({ value: 36, from: "kmh", to: "ms" }, "36 km/h =", "10 m/s")],
  "time-converter": [V({ value: 1, from: "d", to: "min" }, "1 d =", "1,440 min")],
  "data-storage-converter": [V({ value: 1, from: "TB", to: "GiB" }, "1 TB =", "931.323 GiB")],
  "pressure-converter": [V({ value: 1, from: "atm", to: "kPa" }, "1 atm =", "101.325 kPa")],
  "energy-converter": [V({ value: 1, from: "kWh", to: "J" }, "1 kWh =", "3,600,000 J")],
  "power-converter": [V({ value: 1, from: "kW", to: "W" }, "1 kW =", "1,000 W")],
  "angle-converter": [V({ value: 1, from: "turn", to: "deg" }, "1 turn =", "360 \u00b0")],
  "frequency-converter": [V({ value: 60, from: "rpm", to: "Hz" }, "60 rpm =", "1 Hz")],
  "fuel-efficiency-converter": [V({ value: 10, from: "l100", to: "kml" }, "10 L/100 km =", "10 km/L")],
  "cooking-measurement-converter": [V({ value: 1, from: "tbsp", to: "tsp" }, "1 tbsp =", "3 tsp")],
};

// how people read the answer: feet and inches, stones, and no digits cut off big numbers
const has = (label: string, value: string): Case["check"] => (o) => (o.stats?.some((s) => s.label === label && s.value === value) ? undefined : JSON.stringify(o.stats));
suite["cm-to-inches"].push({ name: "height", input: { values: { value: 180 } }, check: has("Feet and inches", "5 ft 10.87 in") }, { name: "rounds up to a whole foot", input: { values: { value: 182.879 } }, check: has("Feet and inches", "6 ft 0 in") });
suite["kg-to-lbs"].push({ name: "stones", input: { values: { value: 72 } }, check: has("Stones and pounds", "11 st 4.73 lb") }, { name: "ounces", input: { values: { value: 3.5 } }, check: has("Pounds and ounces", "7 lb 11.46 oz") });
suite["km-to-miles"].push({ name: "big numbers keep their digits", input: { values: { value: 1987654.321 } }, check: has("1,987,654.321 km =", "1,235,071.14 mi") });
