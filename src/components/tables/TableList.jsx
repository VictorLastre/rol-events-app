import TableCard from './TableCard'

function TableList({ tables }) {
  if (tables.length === 0) {
    return <p>No hay mesas para este evento</p>
  }

  return (
    <div>
      {tables.map(table => (
        <TableCard key={table.id} table={table} />
      ))}
    </div>
  )
}

export default TableList
