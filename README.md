# 🧪 Developer Notes: Reusable DataTable Component

This is a guide to the reusable DataTable component used in the project.  

---

## ✅ Required Props

| Prop     | Type                                 | Description                    |
|----------|--------------------------------------|--------------------------------|
| `columns` | `ColumnDef<TData, TValue>[]`         | Column definitions (required) |
| `data`    | `TData[]`                            | Array of table data (required) |

---

## 🔄 Pagination

| Prop              | Type                            | Description                            |
|-------------------|----------------------------------|----------------------------------------|
| `paginationMode`  | `'client' \| 'server' \| 'none'` | Optional. Defaults to `'client'`       |
| `pageSize`        | `number`                         | Optional. Defaults to `10`             |
| `totalPages`      | `number`                         | **Server only.** Defaults to `1`       |
| `currentPage`     | `number`                         | **Server only.** Defaults to `1`       |
| `onPageChange`    | `(page: number) => void`         | **Server only.** Page change handler   |
| `onPageSizeChange`| `(size: number) => void`         | **Server only.** Page size handler     |

---

## 🔍 Search

| Prop                  | Type                           | Description                             |
|-----------------------|--------------------------------|-----------------------------------------|
| `searchableColumns`   | `string[]`                     | Optional. Default: `[]`                 |
| `onSearch`            | `(query: string) => void`      | **Server only.** Triggers search        |
| `searchPlaceholder`   | `string`                       | Optional. Default: `"Search..."`       |
| `enableSearchButton`  | `boolean`                      | Optional. Default: `false`              |

---

## 🚦 States

| Prop        | Type      | Description                  |
|-------------|-----------|------------------------------|
| `isLoading` | `boolean` | Optional. Default: `false`   |

---

## 🧪 Example Usage

```tsx
<DataTable
  columns={columns}
  data={data}
  paginationMode="server"
  pageSize={10}
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={handlePageChange}
  onPageSizeChange={handlePageSizeChange}
  searchableColumns={["name", "email"]}
  onSearch={handleSearch}
  isLoading={isFetching}
/>
