import { useBioPetrolData } from "~/context/biopetrolCtx"
import BioPetrolCard from "./biopetrol-card"
import { useFetchers } from "react-router"

export default function BioPetrolList() {
  const loading = useFetchers().length > 0
  const { bioPetrolStationsData, setbioPetrolStationsData } = useBioPetrolData()

  return (
    <ul>
      {
        loading ?
          "Loading..."
          :
          bioPetrolStationsData.map((station, index) => {
            return (
              <BioPetrolCard
                key={index}
                name={station.name}
                address={station.address}
                aproxWaitTime={station.aproxWaitTime}
                cars={station.cars}
                fuelVol={station.fuelVol}
              />
            )
          })
      }
    </ul>
  )
}