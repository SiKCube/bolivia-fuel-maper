import { createContext, useContext, useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { type BioPetrolStation } from "~/utils/bioPetrol";

type ContextType = {
  bioPetrolStationsData: BioPetrolStation[]
  setbioPetrolStationsData: Dispatch<SetStateAction<BioPetrolStation[]>>
}

const bioPetrolCtx = createContext<ContextType>({
  bioPetrolStationsData: [],
  setbioPetrolStationsData: () => { }
})


export function BioPetrolCtxProvider({ children }: { children: React.ReactNode }) {
  const [bioPetrolStationsData, setbioPetrolStationsData] = useState<BioPetrolStation[]>([])

  useEffect(() => {
    const localstorageBioPetrol = localStorage.getItem("bio-petrol")

    if (localstorageBioPetrol) {
      setbioPetrolStationsData(JSON.parse(localstorageBioPetrol))
    } 
    localStorage.setItem("bio-petrol", JSON.stringify([]))      
  }, [])

  useEffect(() => {
    const localstorageBioPetrol = localStorage.getItem("bio-petrol")
    if (bioPetrolStationsData !== JSON.parse(localstorageBioPetrol!)) {
      localStorage.setItem("bio-petrol", JSON.stringify(bioPetrolStationsData))
    }
  }, [bioPetrolStationsData])

  return (
    <bioPetrolCtx.Provider value={{ bioPetrolStationsData, setbioPetrolStationsData }}>
      {children}
    </bioPetrolCtx.Provider>
  )
}

export const useBioPetrolData = () => useContext(bioPetrolCtx)