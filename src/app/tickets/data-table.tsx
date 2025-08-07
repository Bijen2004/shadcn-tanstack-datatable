"use client"

import {
  ColumnDef,
  flexRender,
  getFilteredRowModel,
  ColumnFiltersState,
  VisibilityState,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
  SortingState,
  getSortedRowModel,
} from "@tanstack/react-table"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem
} from "@/components/ui/dropdown-menu"

import { Input } from "@/components/ui/input"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Search } from 'lucide-react'
import React from "react"
import toast from 'react-hot-toast'

type PaginationMode = 'client' | 'server' | 'none'

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  
  paginationMode?: PaginationMode
  pageSize?: number
  totalPages?: number
  currentPage?: number
  onPageChange?: (page: number) => void
  onPageSizeChange?: (size: number) => void
  
  searchableColumns?: string[]
  onSearch?: (query: string) => void
  searchPlaceholder?: string
  enableSearchButton?: boolean
  
  isLoading?: boolean
}

export function DataTable<TData, TValue>({
  columns,
  data,
  paginationMode = 'client',
  pageSize = 10,
  totalPages = 1,
  currentPage = 1,
  onPageChange,
  onPageSizeChange,
  searchableColumns = [],
  onSearch,
  searchPlaceholder = "Search...",
  enableSearchButton = false,
  isLoading = false
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [globalFilter, setGlobalFilter] = React.useState<string>("")
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: pageSize
  })
  const [pageSizeInput, setPageSizeInput] = React.useState<string>(pageSize.toString())
  const [searchInput, setSearchInput] = React.useState<string>("")
  
  React.useEffect(() => {
    if (paginationMode === 'server') {
      setPageSizeInput(pageSize.toString())
    }
  }, [pageSize, paginationMode])

  React.useEffect(() => {
    if (paginationMode === 'client') {
      setPageSizeInput(pagination.pageSize.toString())
    }
  }, [pagination.pageSize, paginationMode])
  
  const globalFilterFn = React.useCallback((row: any, columnId: string, filterValue: string) => {
    if (!filterValue || searchableColumns.length === 0) return true
    
    const searchValue = filterValue.toLowerCase()
    return searchableColumns.some(columnKey => {
      const cellValue = row.getValue(columnKey)
      return cellValue ? String(cellValue).toLowerCase().includes(searchValue) : false
    })
  }, [searchableColumns])

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: paginationMode !== 'none' ? getPaginationRowModel() : undefined,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: paginationMode === 'client' ? setPagination : undefined,
    globalFilterFn,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      globalFilter,
      ...(paginationMode === 'client' && { pagination }),
      ...(paginationMode === 'server' && { 
        pagination: { 
          pageIndex: currentPage - 1, 
          pageSize: pageSize 
        }
      })
    },
    manualPagination: paginationMode === 'server',
    pageCount: paginationMode === 'server' ? totalPages : undefined
  })

  const handleSearchChange = React.useCallback((value: string) => {
    if (enableSearchButton) {
      setSearchInput(value)
    } else {
      if (paginationMode === 'server' && onSearch) {
        onSearch(value)
      } else {
        setGlobalFilter(value)
      }
    }
  }, [paginationMode, onSearch, enableSearchButton])

  const handleSearchSubmit = React.useCallback(() => {
    if (paginationMode === 'server' && onSearch) {
      onSearch(searchInput)
    } else {
      setGlobalFilter(searchInput)
    }
  }, [paginationMode, onSearch, searchInput])

  const handleSearchKeyPress = React.useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && enableSearchButton) {
      handleSearchSubmit()
    }
  }, [enableSearchButton, handleSearchSubmit])

  const handlePageSizeChange = React.useCallback((newPageSize: number) => {
    if (paginationMode === 'client') {
      setPagination(prev => ({
        pageIndex: 0,
        pageSize: newPageSize
      }))
    } else if (paginationMode === 'server' && onPageSizeChange) {
      onPageSizeChange(newPageSize)
    }
  }, [paginationMode, onPageSizeChange])

  const validatePageSize = React.useCallback((value: string) => {
    const numValue = parseInt(value)
    
    if (isNaN(numValue) || value.trim() === '') {
      setPageSizeInput(pagination.pageSize.toString())
      return
    }
    
    if (numValue < 1) {
      toast.error("Page size must be at least 1")
      setPageSizeInput(pagination.pageSize.toString())
      return
    }
    
    if (numValue > 15) {
      toast.error("Page size cannot exceed 15")
      setPageSizeInput(pagination.pageSize.toString())
      return
    }
    
    handlePageSizeChange(numValue)
  }, [pagination.pageSize, handlePageSizeChange])

  const handlePageChange = React.useCallback((newPage: number) => {
    if (paginationMode === 'server' && onPageChange) {
      onPageChange(newPage)
    }
  }, [paginationMode, onPageChange])

  const renderPaginationControls = () => {
    if (paginationMode === 'none') return null

    if (paginationMode === 'server') {
      return (
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center space-x-2">
            <p className="text-sm font-medium">
              Page {currentPage} of {totalPages}
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1 || isLoading}
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1 || isLoading}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages || isLoading}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage === totalPages || isLoading}
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )
    }

    return (
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center space-x-2">
          <p className="text-sm font-medium">
            Page {table.getState().pagination.pageIndex + 1} of{" "}
            {table.getPageCount()}
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {searchableColumns.length > 0 && (
            <div className="flex items-center space-x-1">
              <Input
                placeholder={searchPlaceholder}
                value={enableSearchButton ? searchInput : (paginationMode === 'server' ? "" : globalFilter ?? "")}
                onChange={(event) => handleSearchChange(event.target.value)}
                onKeyDown={handleSearchKeyPress}
                className="max-w-sm"
                disabled={isLoading}
              />
              {enableSearchButton && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSearchSubmit}
                  disabled={isLoading}
                >
                  <Search className="h-4 w-4" />
                </Button>
              )}
            </div>
          )}
          
          {paginationMode !== 'none' && (
            <div className="flex items-center space-x-1">
              <Input
                type="number"
                placeholder="Page size"
                value={pageSizeInput}
                onChange={(e) => setPageSizeInput(e.target.value)}
                onBlur={(e) => validatePageSize(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    validatePageSize(e.currentTarget.value)
                  }
                }}
                className="w-20"
                disabled={isLoading}
                min="1"
                max="15"
              />
              <span className="text-sm text-muted-foreground">items</span>
            </div>
          )}
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" disabled={isLoading}>
              Columns
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  className="capitalize"
                  checked={column.getIsVisible()}
                  onCheckedChange={(value) => column.toggleVisibility(!!value)}
                >
                  {column.id}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  Loading...
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {renderPaginationControls()}
    </div>
  )
}