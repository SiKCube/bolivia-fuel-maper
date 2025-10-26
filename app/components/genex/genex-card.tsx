import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion"
import { CarIcon, FuelIcon, LocateIcon } from "lucide-react";
import { type GenexStation } from "~/utils/genex"

export default function GenexCard({ name, address, lastUpdated, products }: GenexStation) {
  return (
    <Card className="w-[90vw]  md:w-[45vw]">
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <CardDescription>Ultima actualizacion: {lastUpdated}</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple">
          {
            products.map((el, index) =>
              <AccordionItem value={el.name} key={index}>
                <AccordionTrigger>
                  <FuelIcon />
                  {el.name}
                </AccordionTrigger>
                <AccordionContent>
                  <ul>
                    <li className="flex gap-1">
                      <FuelIcon />
                      {el.volume}
                    </li>
                    <li className="flex gap-1">
                      <CarIcon />
                      {el.capacity}
                    </li>
                    <li className="flex gap-1">
                      {el.waitTime} auto
                    </li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            )
          }
        </Accordion>
      </CardContent>
      <CardFooter>
        <span className="flex gap-1">
          <LocateIcon />
          {address}
        </span>
      </CardFooter>
    </Card>
  )
}