import React, { ReactNode } from 'react';
import { View, Text } from '@react-pdf/renderer';
import { tableStyles } from '../styles';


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
};

function ReportTable<T>({ columns, data, title, description }: TableProps<T>) {
  return (
    <View style={tableStyles.table}>
      {(title || description) && (
        <View style={{ display: 'flex', flexDirection: 'column', padding: 18, alignContent: 'flex-start', justifyContent: 'flex-start' }}>
          {title && (
            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 8, justifyContent: 'flex-start', alignItems: 'center'}}>
              <Text style={tableStyles.title}>{title}</Text>
              <View style={tableStyles.badge}>
                <Text>{data.length}</Text>
              </View>
            </View>
          )}
          {description && <Text style={tableStyles.description}>{description}</Text>}
        </View>
      )}

      {/* Table Header */}
      <View style={[tableStyles.row, tableStyles.bold, tableStyles.header]}>
        {columns.map((column, index) => (
          <Text
            key={index}
            style={[
              tableStyles.cell,
              {
                flex: column.flex || 1,                  
                width: column.width || undefined,   
              }
            ]}
          >
            {column.header}
          </Text>
        ))}
      </View>

      {/* Table Rows */}
      {data.map((row, rowIndex) => (
        <View key={rowIndex} style={tableStyles.row} wrap={false}>
          {columns.map((column, colIndex) => {
            // Determine the actual content inside the cell
            const rawValue = typeof column.accessor === 'function'
              ? column.accessor(row)
              : row[column.accessor];

            let cellContent: ReactNode;

            // Handle special types that are not directly renderable
            if (rawValue === undefined || rawValue === null) {
              cellContent = ''; 
            } else if (typeof rawValue === 'boolean') {
              cellContent = rawValue ? 'True' : 'False'; 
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
                  }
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
                    flex: column.flex || 1,
                    color: '#7D89B0',
                  }
                ]}
              >
                {cellContent}
              </Text>
            );
          })}
        </View>
      ))}
    </View>
  );
}

export default ReportTable;