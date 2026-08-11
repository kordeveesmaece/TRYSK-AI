import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'
import type { ReactNode } from 'react'
import { tokens } from '@/theme'

interface Column<T> {
  header: string
  render: (row: T) => ReactNode
  align?: 'left' | 'right' | 'center'
}

interface DataTableProps<T> {
  columns: Column<T>[]
  rows: T[]
  keyField: (row: T) => string
}

export default function DataTable<T>({ columns, rows, keyField }: DataTableProps<T>) {
  return (
    <TableContainer component={Paper} sx={{ borderRadius: 2.5 }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell
                key={col.header}
                align={col.align ?? 'left'}
                sx={{ fontWeight: 600, color: tokens.colors.textSecondary, fontSize: 12.5, textTransform: 'uppercase', letterSpacing: 0.3 }}
              >
                {col.header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={keyField(row)} hover>
              {columns.map((col) => (
                <TableCell key={col.header} align={col.align ?? 'left'}>
                  {col.render(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
