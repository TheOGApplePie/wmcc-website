import { notFound } from "next/navigation";
import Prototype from "../Prototype";
export default function Page() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <Prototype admin />;
}
