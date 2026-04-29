import { Edit3, Trash2 } from 'lucide-react'
import { Button, Badge } from '../../components/ui'
import { DataTable, TableRow } from '../../components/tables'
import { formatCurrency, formatDate } from '../../utils'

export function ProductTable({ products, onEdit, onDelete }) {
  return (
    <>
      {/* Desktop View: Table */}
      <div className="hidden xl:block">
        <DataTable
          columns={['Product', 'Category', 'Price', 'Stock', 'Sales', 'Status', 'Created', 'Actions']}
          data={products}
          renderRow={(product) => (
            <TableRow key={product.id}>
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <img src={product.image} alt={product.name} className="h-12 w-12 rounded-2xl object-cover" />
                  <div>
                    <p className="font-medium text-slate-950 dark:text-slate-100">{product.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{product.sku}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{product.category}</td>
              <td className="px-5 py-4 text-sm font-medium text-slate-950 dark:text-slate-100">{formatCurrency(product.price)}</td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{product.stock}</td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{product.sales}</td>
              <td className="px-5 py-4">
                <Badge tone={product.status}>{product.status}</Badge>
              </td>
              <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">{formatDate(product.createdAt)}</td>
              <td className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <Button type="button" variant="ghost" size="sm" onClick={() => onEdit(product)}>
                    <Edit3 size={16} />
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={() => onDelete(product)}>
                    <Trash2 size={16} />
                  </Button>
                </div>
              </td>
            </TableRow>
          )}
          emptyMessage="No products match the current filters."
        />
      </div>

      {/* Mobile View: Cards */}
      <div className="grid gap-4 xl:hidden pb-32">
        {products.map((product) => (
          <div
            key={product.id}
            className="rounded-[28px] border border-white/60 bg-white/80 p-5 shadow-xl backdrop-blur-sm dark:border-slate-800/50 dark:bg-slate-950/80 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <img src={product.image} alt={product.name} className="h-12 w-12 rounded-2xl object-cover" />
                <div className="min-w-0">
                  <p className="font-semibold text-slate-950 dark:text-slate-100 truncate">{product.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{product.sku}</p>
                </div>
              </div>
              <Badge tone={product.status}>{product.status}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-y-3 border-t border-slate-100/50 pt-4 text-sm dark:border-slate-800/50">
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Category</span>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5">{product.category}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Price</span>
                <p className="font-medium text-slate-950 dark:text-slate-50 mt-0.5">{formatCurrency(product.price)}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Stock</span>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5">{product.stock}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs uppercase tracking-[0.1em]">Sales</span>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5">{product.sales}</p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100/50 dark:border-slate-800/50">
              <Button type="button" variant="ghost" size="sm" onClick={() => onEdit(product)}>
                <Edit3 size={16} />
              </Button>
              <Button type="button" variant="ghost" size="sm" onClick={() => onDelete(product)}>
                <Trash2 size={16} />
              </Button>
            </div>
          </div>
        ))}
        {products.length === 0 && (
          <div className="text-center py-12 text-slate-500 dark:text-slate-400 bg-white/80 dark:bg-slate-950/80 rounded-[28px] border border-white/60 dark:border-slate-800/50">
            No products match the current filters.
          </div>
        )}
      </div>
    </>
  )
}
