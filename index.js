const app = document.querySelector(".app");
const lightMode = document.querySelector("#light-mode");
const darkMode = document.querySelector("#dark-mode");
const vehicleImage = document.querySelector("#vehicle-image");
const vehiclePlaceholder = document.querySelector("#vehicle-placeholder");
const vehicleYear = document.querySelector("#vehicle-year");
const vehicleMake = document.querySelector("#vehicle-make");
const vehicleModel = document.querySelector("#vehicle-model");
const vehicleEngine = document.querySelector("#vehicle-engine");
const fuelType = document.querySelector("#fuel-type");
const fuelEfficiency = document.querySelector("#fuel-efficiency");
const journeyDistance = document.querySelector("#journey-distance");
const distanceUnit = document.querySelector("#distance-unit");
const oneWay = document.querySelector("#one-way");
const roundTrip = document.querySelector("#round-trip");
const fuelPrice = document.querySelector("#fuel-price");
const travellers = document.querySelector("#travellers");
const errorMessage = document.querySelector("#error-message");
const calculateBtn = document.querySelector("#calculate-btn");
const totalCost = document.querySelector("#total-cost");
const resetBtn = document.querySelector("#reset-btn");
const distanceBox = document.querySelector("#distance");
const fuelRequired = document.querySelector("#fuel-required");
const costPerPerson = document.querySelector("#cost-per-person");
const costPerMile = document.querySelector("#cost-per-mile");
const costPerDistanceLabel = document.querySelector("#cost-per-distance-label");
const returnCost = document.querySelector("#return-cost");

const formFields = [
  vehicleYear,
  vehicleMake,
  vehicleModel,
  vehicleEngine,
  fuelType,
  fuelEfficiency,
  journeyDistance,
  fuelPrice,
  travellers,
];

const tripOptions = [distanceUnit, oneWay, roundTrip];

const themeSwitch = (isLight) => {
  app.classList.toggle("light-mode", isLight);
  lightMode.classList.toggle("active", isLight);
  darkMode.classList.toggle("active", !isLight);
};

const resetSelect = (selectElement, placeholder) => {
  selectElement.innerHTML = `<option value="">${placeholder}</option>`;
};

const populateYears = (vehicles) => {
  const years = [];
  vehicles.forEach((vehicle) => {
    if (!years.includes(vehicle.year)) {
      years.push(vehicle.year);
    }
  });

  years.forEach((year) => {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    vehicleYear.append(option);
  });
};

const populateMakes = (vehicles, selectedYear) => {
  resetSelect(vehicleMake, "Select make");
  const makes = [];
  vehicles.forEach((vehicle) => {
    if (vehicle.year === selectedYear && !makes.includes(vehicle.make)) {
      makes.push(vehicle.make);
    }
  });
  makes.forEach((make) => {
    const option = document.createElement("option");
    option.value = make;
    option.textContent = make;
    vehicleMake.append(option);
  });
};

const populateModels = (vehicles, selectedYear, selectedMake) => {
  resetSelect(vehicleModel, "Select model");
  const models = [];
  vehicles.forEach((vehicle) => {
    if (
      vehicle.year === selectedYear &&
      vehicle.make === selectedMake &&
      !models.includes(vehicle.model)
    ) {
      models.push(vehicle.model);
    }
  });
  models.forEach((model) => {
    const option = document.createElement("option");
    option.value = model;
    option.textContent = model;
    vehicleModel.append(option);
  });
};

const populateEngines = (
  vehicles,
  selectedYear,
  selectedMake,
  selectedModel,
) => {
  resetSelect(vehicleEngine, "Select engine");
  const engines = [];
  vehicles.forEach((vehicle) => {
    if (
      vehicle.year === selectedYear &&
      vehicle.make === selectedMake &&
      vehicle.model === selectedModel &&
      !engines.includes(vehicle.engine)
    ) {
      engines.push(vehicle.engine);
    }
  });
  engines.forEach((engine) => {
    const option = document.createElement("option");
    option.value = engine;
    option.textContent = engine;
    vehicleEngine.append(option);
  });
};

const populateVehicleDetails = (
  vehicles,
  selectedYear,
  selectedMake,
  selectedModel,
  selectedEngine,
) => {
  vehicles.forEach((vehicle) => {
    if (
      vehicle.year === selectedYear &&
      vehicle.make === selectedMake &&
      vehicle.model === selectedModel &&
      vehicle.engine === selectedEngine
    ) {
      fuelType.value = vehicle.fuel;
      fuelEfficiency.value = vehicle.mpg;
      removeError(fuelType);
      removeError(fuelEfficiency);
    }
  });
};

const showVehicleImage = (selectedMake, selectedModel) => {
  const make = selectedMake.toLowerCase().replaceAll(" ", "-");
  const model = selectedModel
    .toLowerCase()
    .replaceAll(" ", "-")
    .replaceAll("+", "-plus");
  vehicleImage.src = `images/${make}-${model}.jpg`;
  vehicleImage.hidden = false;
  vehiclePlaceholder.hidden = true;
};

const resetVehicleImage = () => {
  vehicleImage.removeAttribute("src");
  vehicleImage.hidden = true;
  vehiclePlaceholder.hidden = false;
};

const resetFuelDetails = () => {
  fuelType.value = "";
  fuelEfficiency.value = "";
};

const addError = (inputField, message) => {
  inputField.classList.add("error");
  const fieldContainer = inputField.closest(".field");
  const error = document.createElement("p");
  error.classList.add("field-error");
  error.textContent = message;
  fieldContainer.append(error);
};

const removeError = (inputField) => {
  inputField.classList.remove("error");
  const fieldContainer = inputField.closest(".field");
  const error = fieldContainer.querySelector(".field-error");
  if (error) {
    error.remove();
  }
};

const convertToMiles = (distance, unit) => {
  if (unit === "km") {
    const result = distance / 1.609344;
    return result;
  } else {
    return distance;
  }
};

const calculateTripDistance = (distance, isRoundTrip) => {
  if (isRoundTrip === true) {
    return distance * 2;
  } else {
    return distance;
  }
};

const calculateFuelRequired = (distance, mpg) => {
  const gallons = distance / mpg;
  const litres = gallons * 4.54609;
  return litres;
};

const calculateTotalTrip = (litres, pricePerLitre) => {
  const result = litres * pricePerLitre;
  return result;
};

const calculateCostPerPerson = (totalCostTrip, people) => {
  const result = totalCostTrip / people;
  return result;
};

const calculateCostPerDistance = (totalCostTrip, distance) => {
  const result = totalCostTrip / distance;
  return result;
};

const formatCurrency = (amount) => {
  return amount.toLocaleString("en-GB", {
    style: "currency",
    currency: "GBP",
  });
};

const resetResults = () => {
  if (distanceUnit.value === "km") {
    distanceBox.textContent = "0.00 km";
    costPerDistanceLabel.textContent = "Cost per km";
  } else {
    distanceBox.textContent = "0.00 mi";
    costPerDistanceLabel.textContent = "Cost per mile";
  }
  totalCost.textContent = "£0.00";
  fuelRequired.textContent = "0.00 L";
  costPerPerson.textContent = "£0.00";
  costPerMile.textContent = "£0.00";
  returnCost.textContent = "£0.00";
};

const validateInputs = () => {
  let isValid = true;

  formFields.forEach((formField) => {
    removeError(formField);
  });

  const mpg = Number(fuelEfficiency.value);
  const distance = Number(journeyDistance.value);
  const price = Number(fuelPrice.value);
  const people = Number(travellers.value);

  if (vehicleYear.value === "") {
    addError(vehicleYear, "Select year");
    isValid = false;
  }
  if (vehicleMake.value === "") {
    addError(vehicleMake, "Select make");
    isValid = false;
  }
  if (vehicleModel.value === "") {
    addError(vehicleModel, "Select model");
    isValid = false;
  }
  if (vehicleEngine.value === "") {
    addError(vehicleEngine, "Select engine");
    isValid = false;
  }
  if (fuelType.value === "") {
    addError(fuelType, "Select fuel");
    isValid = false;
  }
  if (mpg <= 0 || !Number.isFinite(mpg)) {
    addError(fuelEfficiency, "Select efficiency");
    isValid = false;
  }
  if (distance <= 0 || !Number.isFinite(distance)) {
    addError(journeyDistance, "Enter a distance");
    isValid = false;
  }
  if (price <= 0 || !Number.isFinite(price)) {
    addError(fuelPrice, "Enter a fuel price");
    isValid = false;
  }
  if (people <= 0 || !Number.isInteger(people)) {
    addError(travellers, "Enter the number of travellers");
    isValid = false;
  }
  return isValid;
};

populateYears(vehicles);

vehicleYear.addEventListener("change", function () {
  const year = Number(vehicleYear.value);
  populateMakes(vehicles, year);
  resetVehicleImage();
  resetFuelDetails();
  resetSelect(vehicleModel, "Select model");
  resetSelect(vehicleEngine, "Select engine");
});

vehicleMake.addEventListener("change", function () {
  const selectedMake = vehicleMake.value;
  const selectedYear = Number(vehicleYear.value);
  populateModels(vehicles, selectedYear, selectedMake);
  resetVehicleImage();
  resetFuelDetails();
  resetSelect(vehicleEngine, "Select engine");
});

vehicleModel.addEventListener("change", function () {
  const selectedYear = Number(vehicleYear.value);
  const selectedMake = vehicleMake.value;
  const selectedModel = vehicleModel.value;
  populateEngines(vehicles, selectedYear, selectedMake, selectedModel);
  if (selectedModel === "") {
    resetVehicleImage();
  } else {
    showVehicleImage(selectedMake, selectedModel);
  }
  resetFuelDetails();
});

vehicleEngine.addEventListener("change", function () {
  const selectedYear = Number(vehicleYear.value);
  const selectedMake = vehicleMake.value;
  const selectedModel = vehicleModel.value;
  const selectedEngine = vehicleEngine.value;
  resetFuelDetails();
  populateVehicleDetails(
    vehicles,
    selectedYear,
    selectedMake,
    selectedModel,
    selectedEngine,
  );
});

vehicleImage.addEventListener("error", function () {
  resetVehicleImage();
});

calculateBtn.addEventListener("click", function () {
  if (validateInputs() === false) {
    return;
  }
  const distance = Number(journeyDistance.value);
  const unit = distanceUnit.value;
  const mpg = Number(fuelEfficiency.value);
  const price = Number(fuelPrice.value);
  const people = Number(travellers.value);
  const isRoundTrip = roundTrip.checked;
  const totalDistance = calculateTripDistance(distance, isRoundTrip);
  const distanceInMiles = convertToMiles(totalDistance, unit);
  const totalLitres = calculateFuelRequired(distanceInMiles, mpg);
  const tripCost = calculateTotalTrip(totalLitres, price);
  const perPerson = calculateCostPerPerson(tripCost, people);
  const perDistance = calculateCostPerDistance(tripCost, totalDistance);
  const returnDistance = calculateTripDistance(distance, true);
  const returnMiles = convertToMiles(returnDistance, unit);
  const returnLitres = calculateFuelRequired(returnMiles, mpg);
  const returnTripCost = calculateTotalTrip(returnLitres, price);

  distanceBox.textContent = `${totalDistance} ${unit}`;
  totalCost.textContent = formatCurrency(tripCost);
  fuelRequired.textContent = `${totalLitres.toFixed(2)} L`;
  costPerPerson.textContent = formatCurrency(perPerson);
  costPerMile.textContent = formatCurrency(perDistance);
  returnCost.textContent = formatCurrency(returnTripCost);

  if (unit === "km") {
    costPerDistanceLabel.textContent = "Cost per km";
  } else {
    costPerDistanceLabel.textContent = "Cost per mile";
  }
});

resetBtn.addEventListener("click", function () {
  resetVehicleImage();
  vehicleYear.value = "";
  resetSelect(vehicleMake, "Select make");
  resetSelect(vehicleModel, "Select model");
  resetSelect(vehicleEngine, "Select engine");
  resetFuelDetails();
  formFields.forEach((formField) => {
    removeError(formField);
  });

  journeyDistance.value = "";
  distanceUnit.value = "mi";
  oneWay.checked = true;
  fuelPrice.value = "";
  travellers.value = "1";
  resetResults();
  errorMessage.textContent = "";
});

formFields.forEach((formField) => {
  formField.addEventListener("input", function () {
    removeError(formField);
    resetResults();
  });
});

tripOptions.forEach((tripOption) => {
  tripOption.addEventListener("change", function () {
    resetResults();
  });
});

lightMode.addEventListener("click", function () {
  themeSwitch(true);
});

darkMode.addEventListener("click", function () {
  themeSwitch(false);
});
