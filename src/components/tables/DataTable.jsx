export function DataTable({ columns, data, renderRow, emptyMessage = 'No records available.' }) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/60 bg-white/80 dark:border-slate-800 dark:bg-slate-950/80">
      <div className="overflow-x-auto">
        <table className="min-w-full w-max">
          <thead className="bg-slate-50/70 dark:bg-slate-900">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={column}
                  className={`px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 whitespace-nowrap ${
                    index === 0 ? 'sticky left-0 z-20 bg-slate-50 dark:bg-slate-900 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]' : ''
                  }`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length ? (
              data.map(renderRow)
            ) : (
              <tr>
                <td className="px-5 py-12 text-center text-sm text-slate-500 dark:text-slate-400" colSpan={columns.length}>
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
