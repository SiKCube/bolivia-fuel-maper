import axios from "axios";
import { useActionData, useFetcher, type ActionFunctionArgs } from "react-router";
import { Button } from "~/components/ui/button";
import { useBioPetrolData } from "~/context/biopetrolCtx";
import { useGenexData } from "~/context/genexCtx";
import type { BioPetrolStation } from "~/utils/bioPetrol";
import type { GenexStation } from "~/utils/genex";

type FuelTypes = "ESPECIAL" | "PREMIUM" | "DIESEL"

interface StationPros {
  name: string
  adress: string
  fuelVol: number
  aproxVolForCars: number
  waitTimeInSeconds: number
  lastUpdate: string
}

export async function action({ request }: ActionFunctionArgs) {
  const { genex, biopetrol, fuelType } = await request.json() as {
    genex: GenexStation[],
    biopetrol: BioPetrolStation[],
    fuelType: FuelTypes
  }

  const genexStationsPros = genex.map((genexStation): StationPros | undefined => {
    const product = genexStation.products.find((product) =>
      product.name.includes(fuelType)
    )

    if (product) return {
      name: genexStation.name,
      adress: genexStation.address,
      fuelVol: product.volume,
      aproxVolForCars: product.capacity,
      waitTimeInSeconds: product.waitTime,
      lastUpdate: genexStation.lastUpdated,
    }
  })

  const biopetrolStationsPros = biopetrol.map((biopetrolStation) => {
    return {
      name: biopetrolStation.name,
      adress: biopetrolStation.address,
      fuelVol: biopetrolStation.fuelVol,
      aproxVolForCars: biopetrolStation.cars,
      waitTimeInSeconds: biopetrolStation.aproxWaitTime,
      lastUpdate: "BRUH",
    }
  })

  const response = { genexStationsPros, biopetrolStationsPros }

  // axios.post("https://api.openrouteservice.org/v2/directions/driving-car/geojson", {
  //   coordinates: [[]]
  // })
  return response
}

export default function Home() {
  const data = useActionData<typeof action>()
  const fetcher = useFetcher()

  const genexCtx = useGenexData()
  const biopetrolCtx = useBioPetrolData()

  const submitFunc = () => {
    fetcher.submit({
      genex: JSON.stringify(genexCtx.genexStationsData),
      biopetrol: JSON.stringify(biopetrolCtx.bioPetrolStationsData)
    }, {
      method: "post",
      encType: "application/json"
    })
  }

  return (
    <>
      <h1>HOla mundo!</h1>
      <Button onClick={submitFunc} disabled={fetcher.state !== "idle"}>
        Calculate
      </Button>
      {data ?? "NO DATA BRO"}
    </>
  )
}