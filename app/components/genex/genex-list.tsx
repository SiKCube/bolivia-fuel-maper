import { useGenexData } from "~/context/genexCtx"
import GenexCard from "./genex-card"
import { useFetchers } from "react-router"

export default function GenexList() {
  const loading = useFetchers().length > 0
  const { genexStationsData, setGenexStationsData } = useGenexData()

  return (
    <ul>
      {
        loading ?
          "Loading..."
          :
          genexStationsData.map((station, index) => {
            return (
              <GenexCard
                key={index}
                name={station.name}
                address={station.address}
                products={station.products}
                lastUpdated={station.lastUpdated}
              />
            )
          })
      }
    </ul>
  )
}