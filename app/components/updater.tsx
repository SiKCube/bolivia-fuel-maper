import { useEffect } from "react"
import { useFetcher, useFetchers } from "react-router"
import { useBioPetrolData } from "~/context/biopetrolCtx"
import { useConfig } from "~/context/configCtx"
import { useGenexData } from "~/context/genexCtx"
import { Button } from "./ui/button"

export default function Updater() {
  const genexCtx = useGenexData()
  const bioPetroCtx = useBioPetrolData()
  const { config } = useConfig()

  const loading = useFetchers().length > 0

  const genexFetcher = useFetcher()
  const bioPetrolFetcher = useFetcher()

  const reload = () => {
    genexFetcher.submit({}, { method: "POST", action: "/api/genex" })
    bioPetrolFetcher.submit({ fuelPreference: config.fuelPreference }, { method: "POST", action: "/api/bioPetrol", encType: "application/json" })
  }

  useEffect(() => {
    setInterval(() => {
      reload()
    }, 100000)
  }, [])

  useEffect(() => {
    if (genexFetcher.data) genexCtx.setGenexStationsData(genexFetcher.data);
    if (bioPetrolFetcher.data) bioPetroCtx.setbioPetrolStationsData(bioPetrolFetcher.data);
  }, [genexFetcher.data, bioPetrolFetcher.data])

  return (
    <Button disabled={loading} onClick={reload}>
      {
        loading ? 
          "Obteniendo datos.."
          :
          "Recargar?"
      }
    </Button>
  )
}