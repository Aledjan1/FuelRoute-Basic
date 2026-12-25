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

const themeSwitch = (isLight) => {
    app.classList.toggle("light-mode", isLight);
    lightMode.classList.toggle("active", isLight);
    darkMode.classList.toggle("active", !isLight);
}

const resetSelect = (selectElement, placeholder) => {
   selectElement.innerHTML = `<option value="">${placeholder}</option>`

}
const populateYears = (vehicles) => {
    const years = [];
    vehicles.forEach(vehicle => {
        if (!years.includes(vehicle.year)) {
            years.push(vehicle.year);
        }
    });

    years.forEach(year => {
        const option = document.createElement("option");
        option.value = year;
        option.textContent = year;
        vehicleYear.append(option);
    });
};

const populateMakes = (vehicles, selectedYear) => {
    resetSelect(vehicleMake, "Select make");
    const makes = [];
    vehicles.forEach(vehicle => {
        if (vehicle.year === selectedYear && !makes.includes(vehicle.make)) {
            makes.push(vehicle.make);
        }
    });
    makes.forEach(make => {
        const option = document.createElement("option");
        option.value = make;
        option.textContent = make;
        vehicleMake.append(option);
    });
};

populateYears(vehicles);

vehicleYear.addEventListener("change", function() {
    const year = Number(vehicleYear.value);
    populateMakes(vehicles, year);
})

lightMode.addEventListener("click", function() {
    themeSwitch(true);
});

darkMode.addEventListener("click", function() {
    themeSwitch(false);
});