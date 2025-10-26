import React, { createContext, useContext, useEffect, useState, type Dispatch, type SetStateAction } from "react"

interface ConfigData {
  fuelPreference: "DIESEL" | "PREMIUM" | "ESPECIAL" 
}

const DEFAULTConfig: ConfigData = { fuelPreference: "ESPECIAL"  }

interface ConfigCtxType {
  config: ConfigData
  setConfig: Dispatch<SetStateAction<ConfigData>>
}

const ConfigCtx = createContext<ConfigCtxType>({
  config: { fuelPreference: "ESPECIAL" },
  setConfig: () => {}
})

export default function ConfigCtxProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<ConfigData>(DEFAULTConfig)

  useEffect(() => {
    const config = localStorage.getItem("config")

    if (config) {
      const configData: ConfigData = JSON.parse(config)
      setConfig(configData)

    } else {
      localStorage.setItem("config", JSON.stringify(DEFAULTConfig))
    }
  }, [])

  useEffect(() => {
    if (config !== JSON.parse(localStorage.getItem("config")!)) {
      localStorage.setItem("config", JSON.stringify(config))
    }
  }, [config])
  
  return (
    <ConfigCtx.Provider value={{ config, setConfig }}>
      {children}
    </ConfigCtx.Provider>
  )
}

export const useConfig = () => useContext(ConfigCtx)
