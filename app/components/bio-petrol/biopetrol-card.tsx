import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "../ui/card";
import { type BioPetrolStation } from "~/utils/bioPetrol";
import { CarIcon, CarTaxiFrontIcon, FuelIcon } from "lucide-react"

export default function BioPetrolCard({ name, address, aproxWaitTime, cars, fuelVol }: BioPetrolStation) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <CardDescription>{address}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-2">
          <li className="flex gap-3"><CarTaxiFrontIcon /> {aproxWaitTime}</li>
          <li className="flex gap-3"><CarIcon />Vol para {cars}</li>
          <li className="flex gap-3"><FuelIcon /> {fuelVol}</li>
        </ul>
      </CardContent>
    </Card>
  )
}