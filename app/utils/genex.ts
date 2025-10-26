import axios from 'axios';
import * as cheerio from 'cheerio';
import fuelURLs from "./fuel-urls.json"

export interface GenexStation {
  name: string;
  address: string;
  lastUpdated: string;
  products: {
    name: string;
    volume: string;
    capacity: string;
    waitTime: string;
  }[];
}

function parseFuelStations(html: string): GenexStation[] {
  const $ = cheerio.load(html);
  const stations: GenexStation[] = [];

  // Find each station row
  $('tr[data-wcpt-product-id]').each((_, row) => {
    const station: GenexStation = {
      name: $(row).find('.station_name').first().text().trim(),
      address: $(row).find('.station_address').first().text().trim(),
      lastUpdated: $(row).find('.station_updated').first().text().trim(),
      products: []
    };

    // Parse each product
    $(row).find('.product_wrapper').each((_, productEl) => {
      const productName = $(productEl).find('.product_name').first().text().trim();
      const productVolume = $(productEl).find('.product_volume').first().text().trim();
      const capacity = $(productEl).find('.product_capacity').first().text().trim();

      const waitTime = $(productEl).find('.product_avg_time').first().text().trim();

      station.products.push({
        name: productName,
        volume: productVolume,
        waitTime,
        capacity
      });
    });

    stations.push(station);
  });

  return stations;
}

export async function getGenexData(): Promise<GenexStation[]> {
  try {
    const response = await axios.get(fuelURLs.genex)

    const html = response.data

    const stations = parseFuelStations(html);

    return stations;
  } catch (error) {
    console.error('Error fetching or parsing fuel data:', error);
    throw error;
  }
}