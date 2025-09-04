import { View } from "@react-pdf/renderer";
import ReactPDFChart from "react-pdf-charts";
import { PieChart, Pie, Label, Legend } from "recharts";
import { Margin } from "recharts/types/util/types";

type DataItem = {
  [key: string]: number | string;
};

type DonutChartProps = {
  data: DataItem[];
  dataKey: string;
  width?: number;
  height?: number;
  stroke?: string;
  margin?: Margin;
  fill?: string;
  label: string;
  strokeWidth?: number;
};

const DonutChart = ({ data, dataKey, label = "Summary" }: DonutChartProps) => {
  const totalCount = data?.reduce(
    (acc, curr) => acc + Number(curr[dataKey]),
    0,
  );
  return (
    <View
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <ReactPDFChart>
        <PieChart height={300} width={350}>
          <Legend
            align="center"
            iconType="circle"
            iconSize={8}
            color="#000"
            verticalAlign="bottom"
            formatter={(value) => (
              <span style={{ color: "#7D89B0" }}>{value}</span>
            )}
          />
          <Pie
            data={
              totalCount !== 0
                ? data
                : [{ name: "No Data", value: 1, fill: "#D0D5DD" }]
            } //render empty data
            dataKey={dataKey}
            nameKey="label"
            innerRadius={90}
            outerRadius={130}
            stroke={data.length === 1 ? "" : undefined}
            cx="50%"
            cy="50%"
            fill="#8884d8"
            strokeWidth={5}
          >
            <Label
              content={({ viewBox }) => {
                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                  return (
                    <svg height={200} width={200}>
                      <circle
                        cx={viewBox.cx}
                        cy={viewBox.cy}
                        r="70"
                        fill="#EFF1F5"
                        strokeWidth="1"
                        rx={90}
                        ry={90}
                        style={{
                          padding: "10px",
                          boxShadow: "0 0 4px rgba(0, 0, 0, 0.2)",
                        }}
                      />
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy ? viewBox?.cy - 10 : 0}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="14px"
                        fontWeight="600"
                        fill="#7D89B0"
                      >
                        {label}
                      </text>
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy ? viewBox?.cy + 25 : 0}
                        textAnchor="middle"
                        fontSize="24px"
                        fontWeight={600}
                        strokeWidth={3}
                        style={{
                          fontWeight: 600,
                        }}
                        fill="#30374F"
                      >
                        {totalCount}
                      </text>
                    </svg>
                  );
                }
                return null;
              }}
            />
          </Pie>
        </PieChart>
      </ReactPDFChart>
    </View>
  );
};

export default DonutChart;
