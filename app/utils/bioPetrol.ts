import axios from "axios"
import { load } from "cheerio"
import fuelURLs from "./fuel-urls.json"

type FuelType = "DIESEL" | "PREMIUM" | "ESPECIAL"

export interface BioPetrolStation {
  name: string
  fuelVol: string
  cars: string
  aproxWaitTime: string
  address: string
}

export async function getBioPetrolData(fuelType: FuelType): Promise<BioPetrolStation[]> {
  if (!fuelURLs["bio-petrol"].url &&
    !fuelURLs["bio-petrol"].diesel &&
    !fuelURLs["bio-petrol"].especial &&
    !fuelURLs["bio-petrol"].premium) throw Error("Config don't exist")

  const bioPetrolURL = new URL(fuelURLs["bio-petrol"].url)

  let fuelTypeURL
  switch (fuelType) {
    case "DIESEL":
      fuelTypeURL = fuelURLs["bio-petrol"].diesel
    case "ESPECIAL":
      fuelTypeURL = fuelURLs["bio-petrol"].especial
    case "PREMIUM":
      fuelTypeURL = fuelURLs["bio-petrol"].premium
  }
  if (!fuelTypeURL) throw Error("Fuel type dont exist")

  const page = await axios.get(bioPetrolURL.href.concat(fuelTypeURL))

  if (!page.data) throw Error("Error on getting page HTML")

  const $ = load(page.data);

  const stations: BioPetrolStation[] = [];

  $(".btn-bio-app").each((_, element: any) => {
    const name = $(element).find(".font-18.font-weight-bold").text().trim();
    const fuelVol = $(element).find(".fa-hand-holding-water").parent().next().text().trim();
    const cars = $(element).find(".fa-car-side").parent().next().text().trim();
    const aproxWaitTime = $(element).find(".fa-stopwatch").parent().next().text().trim();
    const address = $(element).find(".alert-secondary .px-1").text().trim();

    stations.push({ name, fuelVol, cars, aproxWaitTime, address });
  });

  return stations
}
