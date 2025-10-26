import BioPetrolList from "~/components/bio-petrol/biopetrol-list"
import { useBioPetrolData } from "~/context/biopetrolCtx"

export default function BioPetrolPage() {
  return (
    <>
      <h1>Bio Petrol</h1>
      <BioPetrolList />
    </>
  )
}