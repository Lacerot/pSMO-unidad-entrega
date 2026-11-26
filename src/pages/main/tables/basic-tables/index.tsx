import { ComponentCard } from "@/components/shared/component-card";
import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import TableFive from "./table-five";
import TableFour from "./table-four";
import TableOne from "./table-one";
import TableThree from "./table-three";
import TableTwo from "./table-two";

export default function BasicTablesPage() {
  return (
    <div>
      <PageMeta
        title="STS Bolivia"
        description="Servicio de Telecomunicaciones"
      />
      <PageBreadcrumb pageTitle="Tablas" />
      <div className="space-y-6">
        <ComponentCard title="Tabla 1">
          <TableOne />
        </ComponentCard>
        <ComponentCard title="Tabla 2">
          <TableTwo />
        </ComponentCard>
        <ComponentCard title="Tabla 3">
          <TableThree />
        </ComponentCard>
        <ComponentCard title="Tabla 4">
          <TableFour />
        </ComponentCard>
        <ComponentCard title="Tabla 5">
          <TableFive />
        </ComponentCard>
      </div>
    </div>
  );
}
