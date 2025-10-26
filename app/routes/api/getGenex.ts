import { getGenexData, type GenexStation } from "~/utils/genex";

export async function action() {
  const genexData = await getGenexData() as GenexStation[]

  return genexData
}
