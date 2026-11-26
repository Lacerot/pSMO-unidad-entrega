import { PageMeta } from "@/components/shared/page-meta";
import Error404 from "./index";

export default function Error404Page() {
  return (
    <div>
      <PageMeta
        title="Página no encontrada | STS Bolivia"
        description="Servicio de Telecomunicaciones"
      />
      <Error404 />
    </div>
  );
}