import React, { createContext, useContext, useEffect, useState, type Dispatch, type SetStateAction } from "react"
import { type GenexStation } from "~/utils/genex"

type ContextType = {
  genexStationsData: GenexStation[]
  setGenexStationsData: Dispatch<SetStateAction<GenexStation[]>>
}

const genexCtx = createContext<ContextType>({
  genexStationsData: [],
  setGenexStationsData: () => { }
})

export function GenexCtxProvider({ children }: { children: React.ReactNode }) {
  const [genexStationsData, setGenexStationsData] = useState<GenexStation[]>([])

 useEffect(() => {
    const localstorageGenex = localStorage.getItem("genex")

    if (localstorageGenex) {
      setGenexStationsData(JSON.parse(localstorageGenex))
    } 
    localStorage.setItem("genex", JSON.stringify([]))      
  }, [])

  useEffect(() => {
    const localstorageGenex = localStorage.getItem("genex")
    if (genexStationsData !== JSON.parse(localstorageGenex!)) {
      localStorage.setItem("genex", JSON.stringify(genexStationsData))
    }
  }, [genexStationsData])

  return (
    <genexCtx.Provider value={{ genexStationsData, setGenexStationsData }}>
      {children}
    </genexCtx.Provider>
  )
}

export const useGenexData = () => useContext(genexCtx)