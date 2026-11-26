import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/utils";
import EmptyState from "./empty-state";
import OrderRow from "./order-row";
import type { OrdersTableProps } from "./types";

export default function OrdersTable({
  table,
  onSelect,
  onDelete,
  className,
}: OrdersTableProps) {
  const rows = table.getRowModel().rows;
  const isAllSelected = rows.length > 0 && table.getIsAllRowsSelected();

  const handleSelectAll = () => {
    table.toggleAllRowsSelected();
  };

  return (
    <div className={cn("max-w-full overflow-x-auto", className)}>
      <div className="min-w-175 2xl:min-w-202">
        <Table>
          <TableHeader className="border-y border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
            <TableRow>
              <TableCell
                isHeader
                className="px-6 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={isAllSelected}
                    onCheckedChange={handleSelectAll}
                    aria-label="Seleccionar todos los pedidos"
                  />
                  <span>ID de operación</span>
                </div>
              </TableCell>

              <TableCell
                isHeader
                className="px-6 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                Cliente
              </TableCell>

              <TableCell
                isHeader
                className="px-6 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                Producto/Servicio
              </TableCell>

              <TableCell
                isHeader
                className="px-6 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                Valor del trato
              </TableCell>

              <TableCell
                isHeader
                className="px-6 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                Fecha de cierre
              </TableCell>

              <TableCell
                isHeader
                className="px-6 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                Estado
              </TableCell>

              <TableCell
                isHeader
                className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400"
              >
                Acción
              </TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="min-h-96 divide-y divide-gray-100 dark:divide-white/5">
            {rows.length > 0 ? (
              rows.map((row) => (
                <OrderRow
                  key={row.original.id}
                  order={row.original}
                  isSelected={row.getIsSelected()}
                  onSelect={onSelect}
                  onDelete={onDelete}
                />
              ))
            ) : (
              <EmptyState />
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}