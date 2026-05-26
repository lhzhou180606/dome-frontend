import React from "react";

// Minimal, framework-agnostic DataTable for Dome
// This is intentionally lightweight to ensure wide compatibility.

type ColumnConfig<RowT = any> = {
  key: string;
  header: string;
  render?: (row: RowT) => React.ReactNode;
};

export interface DataTableProps<RowT = any> {
  columns: ColumnConfig<RowT>[];
  data: RowT[];
  pageSize?: number;
}

export const DataTable = <RowT extends unknown>({
  columns,
  data,
  pageSize = 10,
}: DataTableProps<RowT>) => {
  const [pageIndex, setPageIndex] = React.useState(0);
  const totalPages = Math.max(1, Math.ceil(data.length / pageSize));
  const start = pageIndex * pageSize;
  const end = Math.min(start + pageSize, data.length);

  const pageData = data.slice(start, end);

  const goto = (index: number) => {
    if (index < 0) index = 0;
    if (index >= totalPages) index = totalPages - 1;
    setPageIndex(index);
  };

  return (
    <div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={c.key}
                style={{
                  textAlign: "left",
                  padding: "8px",
                  borderBottom: "1px solid #ddd",
                }}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pageData.map((row, idx) => (
            <tr key={idx} style={{ borderBottom: "1px solid #f0f0f0" }}>
              {columns.map((c) => (
                <td key={c.key} style={{ padding: "8px" }}>
                  {c.render ? c.render(row) : (row as any)[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div
        style={{
          marginTop: "8px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <button
            onClick={() => goto(0)}
            disabled={pageIndex === 0}
            style={{ padding: "4px 8px" }}
          >
            {"<<"}
          </button>
          <button
            onClick={() => goto(pageIndex - 1)}
            disabled={pageIndex <= 0}
            style={{ padding: "4px 8px" }}
          >
            {"<"}
          </button>
          <span style={{ margin: "0 8px" }}>
            Page {pageIndex + 1} / {totalPages}
          </span>
          <button
            onClick={() => goto(pageIndex + 1)}
            disabled={pageIndex >= totalPages - 1}
            style={{ padding: "4px 8px" }}
          >
            {">"}
          </button>
          <button
            onClick={() => goto(totalPages - 1)}
            disabled={pageIndex >= totalPages - 1}
            style={{ padding: "4px 8px" }}
          >
            {">>"}
          </button>
        </div>
        <div>
          Showing {start + 1}-{end} of {data.length}
        </div>
      </div>
    </div>
  );
};
