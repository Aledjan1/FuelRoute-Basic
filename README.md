# FuelRoute Basic — Journey Cost Calculator

FuelRoute Basic estimates the fuel cost of a car journey in the UK. Enter a one-way distance in miles or kilometres to see how much fuel you’ll need, how much each traveller pays and how much a round trip would cost.

## Run locally

Download or clone the repository and open `index.html` in a browser. You can also open the project folder in VS Code and launch `index.html` with Live Server.

The app uses HTML, CSS and vanilla JavaScript. It reads vehicle data from `vehicles.js` and photos from `images/`. No build step or API key is required.

## Calculate a journey

1. Select the year, make, model and engine. Each choice filters the next list. The calculator fills in the fuel type and UK MPG for the selected vehicle.
2. Enter the **one-way distance** and select miles or kilometres.
3. Choose **One way** or **Round trip**. The calculator doubles the distance for a round trip.
4. Enter the fuel price in pounds per litre and the number of travellers, including the driver.
5. Select **Calculate trip cost**. If any values are missing or invalid, a message appears under each affected field.

**Estimated trip cost** follows the selected trip type. **Return journey** always shows the full cost of travelling there and back, assuming the same distance in each direction.

Changing an input clears the previous estimate. Select **Calculate trip cost** again to update it. **Reset** clears the form and restores miles, one-way travel and one traveller.

## Example

For a car averaging 50 UK MPG, with fuel at £1.45 per litre and two travellers, entering 100 as the one-way distance gives the following estimates.

| Input | Trip type | Total distance | Fuel | Total cost | Per person | Return journey |
|---|---|---:|---:|---:|---:|---:|
| 100 mi | One way | 100 mi | 9.09 L | £13.18 | £6.59 | £26.37 |
| 100 mi | Round trip | 200 mi | 18.18 L | £26.37 | £13.18 | £26.37 |
| 100 km | One way | 100 km | 5.65 L | £8.19 | £4.10 | £16.38 |
| 100 km | Round trip | 200 km | 11.30 L | £16.38 | £8.19 | £16.38 |

## How the estimate works

- Divide kilometres by 1.609344 to convert them to miles.
- Divide total miles by UK MPG to get imperial gallons, then multiply by 4.54609 to get litres.
- Multiply litres by the price per litre to get the total fuel cost.
- Divide the total cost by the number of travellers for each person’s share, or by the total distance in the selected unit for the cost per mile or kilometre.

The calculator rounds values for display only. Splitting the unrounded total can produce a penny’s difference when adding the displayed shares.

The estimate covers fuel only. Actual consumption varies with traffic, driving style and vehicle load.

## Live Demo 

 https://aledjan1.github.io/FuelRoute-Basic/
