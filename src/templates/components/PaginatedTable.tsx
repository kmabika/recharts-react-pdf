import React, { ReactNode } from "react";
import { View, Text, Page } from "@react-pdf/renderer";
import ReportFooter from "./ReportFooter";
import { tableStyles } from "../styles";

/**
 * Column definition type inspired by React Table (TanStack Table)
 * - Uses similar column definition pattern with header and accessor
 * - Supports both property keys and accessor functions for type safety
 * - Includes flexible column sizing options (width/flex)
 */
export type Column<T> = {
  header: ReactNode;
  accessor: keyof T | ((row: T) => ReactNode);
  width?: string;
  flex?: number;
};

type TableProps<T> = {
  columns: Column<T>[];
  data: T[];
  title?: string;
  description?: string;
  hasFooter?: boolean;
  reportFooterData?: {
    createdOn: string;
    generatedBy: string;
    logoBase64: string;
  };
};

/**
 * Paginated Table Component for PDF Generation
 *
 * Inspired by React Table's API design but built for @react-pdf/renderer:
 * - Generic type safety with <T> for data and columns
 * - Declarative column configuration similar to React Table
 * - Data-driven rendering with flexible accessor patterns
 * - Built-in pagination for PDF page breaks
 * - Automatic header repetition across pages
 */
function PaginatedTable<T>({
  columns,
  data,
  title,
  description,
  itemsPerPage = 6,
  hasFooter = false,
  reportFooterData,
}: TableProps<T> & { itemsPerPage?: number }) {
  // Calculate number of pages needed
  const pageCount = Math.ceil(data.length / itemsPerPage);

  return (
    <>
      {[...Array(pageCount)].map((_, pageIndex) => {
        const pageData = data.slice(
          pageIndex * itemsPerPage,
          (pageIndex + 1) * itemsPerPage,
        );

        return (
          <Page
            key={pageIndex}
            size="A4"
            style={[
              tableStyles.page,
              {
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "100%",
              },
              pageIndex > 0 ? tableStyles.pageSpacing : {},
            ]}
          >
            <View style={{ flex: 1 }}>
              <View style={tableStyles.table}>
                {/* Only show title and description on first page */}
                {pageIndex === 0 && (title || description) && (
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      padding: 18,
                      alignContent: "flex-start",
                      justifyContent: "flex-start",
                    }}
                  >
                    {title && (
                      <View
                        style={{
                          flexDirection: "row",
                          gap: 8,
                          marginBottom: 8,
                          justifyContent: "flex-start",
                          alignItems: "center",
                        }}
                      >
                        <Text style={tableStyles.title}>{title}</Text>
                        <View style={tableStyles.badge}>
                          <Text>{data.length}</Text>
                        </View>
                      </View>
                    )}
                    {description && (
                      <Text style={tableStyles.description}>{description}</Text>
                    )}
                  </View>
                )}

                {/* Table Header (on every page) */}
                <View
                  style={[
                    tableStyles.row,
                    tableStyles.bold,
                    tableStyles.header,
                  ]}
                >
                  {columns.map((column, index) => (
                    <Text
                      key={index}
                      style={[
                        tableStyles.cell,
                        {
                          flex: column.flex || 1,
                          width: column.width || undefined,
                        },
                      ]}
                    >
                      {column.header}
                    </Text>
                  ))}
                </View>

                {/* Table Rows for Current Page */}
                {pageData.map((row, rowIndex) => (
                  <View key={rowIndex} style={tableStyles.row}>
                    {columns.map((column, colIndex) => {
                      // Determine the actual content inside the cell
                      const rawValue =
                        typeof column.accessor === "function"
                          ? column.accessor(row)
                          : row[column.accessor];

                      let cellContent: ReactNode;

                      // Handle special types that are not directly renderable
                      if (rawValue === undefined || rawValue === null) {
                        cellContent = "";
                      } else if (typeof rawValue === "boolean") {
                        cellContent = rawValue ? "True" : "False";
                      } else {
                        cellContent = rawValue as ReactNode;
                      }

                      const isComponent = React.isValidElement(cellContent);

                      return isComponent ? (
                        <View
                          key={colIndex}
                          style={[
                            tableStyles.cell,
                            {
                              flex: column.flex || 1,
                              width: column.width || undefined,
                            },
                          ]}
                        >
                          {cellContent}
                        </View>
                      ) : (
                        <Text
                          key={colIndex}
                          style={[
                            tableStyles.cell,
                            {
                              flex: column.flex ?? 1,
                              color: "#7D89B0",
                            },
                          ]}
                        >
                          {cellContent}
                        </Text>
                      );
                    })}
                  </View>
                ))}
              </View>
            </View>
            {hasFooter && pageIndex === pageCount - 1 && (
              <ReportFooter {...reportFooterData} />
            )}
          </Page>
        );
      })}
    </>
  );
}

export default PaginatedTable;
