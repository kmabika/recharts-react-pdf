import { View } from "@react-pdf/renderer";
import ReactPDFChart from "react-pdf-charts";
import {
  BarChart as RBarCharts,
  CartesianGrid,
  XAxis,
  YAxis,
  Legend,
  Bar,
  BarProps,
} from "recharts";
import { Margin } from "recharts/types/util/types";
import {
  HorizontalAlignmentType,
  VerticalAlignmentType,
} from "recharts/types/component/DefaultLegendContent";

type BarDataKey = {
  dataKey: string;
  fill: string;
};

const getMaxNumericValue = (data: any[]): number => {
  return data?.reduce((max: number, obj: any) => {
    const numericValues = Object.values(obj).filter(
      (value): value is number => typeof value === "number",
    );
    const currentMax =
      numericValues.length > 0 ? Math.max(...numericValues) : -Infinity;
    return currentMax > max ? currentMax : max;
  }, -Infinity);
};

const getNumberRange = (num: number) => {
  if (num <= 0) return null;

  const exponent = Math.floor(Math.log10(num));
  const range = Math.pow(10, exponent);

  return range;
};

const calculateYAxisWidth = (num: number | null) => {
  if (!num || num === null) {
    return 50;
  }
  const range = getNumberRange(num);
  if (range === null) {
    return 40;
  }
  if (range >= 1000000) {
    return 70;
  }

  if (range >= 10000) {
    return 60;
  }
  if (range >= 1000) {
    return 50;
  }

  if (range >= 100) {
    return 40;
  }

  return 30;
};

type BarChartTemplateProps = {
  data: unknown[];
  xAxisLabel: {
    value: string;
    position?: string;
    offset?: number;
    angle?: number;
    dy?: number;
    dx?: number;
  };
  unit?: string;
  yAxisLabel: {
    value: string;
    position?: string;
    offset?: number;
    angle?: number;
    dy?: number;
    dx?: number;
  };
  barDataKey: BarDataKey[] | string;
  hasLegend?: boolean;
  hasLegendKey?: boolean;
  width?: number;
  height?: number;
  hasTooltip?: boolean;
  stroke?: string;
  margin?: Margin;
  fill?: string;
  hasLeftYAxis?: boolean;
  leftYAxisKey?: string;
  legend?: {
    align: HorizontalAlignmentType;
    verticalAlign: VerticalAlignmentType;
  };
};

const BarChart = ({
  data,
  yAxisLabel,
  xAxisLabel,
  barDataKey,
  hasLegend = true,
  width = 500,
  height = 250,
  unit,
  fill = "#694C76",
  hasLeftYAxis = false,
  leftYAxisKey,
  legend = { verticalAlign: "top", align: "right" },
}: BarChartTemplateProps) => {
  const highestValue = getMaxNumericValue(data);
  return (
    <View
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <ReactPDFChart>
        <RBarCharts
          width={width}
          height={height}
          data={data}
          barCategoryGap={40}
          margin={{ bottom: 30, left: 20, top: 20 }}
          accessibilityLayer
        >
          {hasLegend && (
            <Legend
              {...legend}
              iconType="circle"
              verticalAlign="top"
              align="right"
              iconSize={8}
              chartWidth={500}
              chartHeight={500}
              formatter={(value) => (
                <span style={{ color: "#7D89B0" }}>{value}</span>
              )}
            />
          )}
          <CartesianGrid y={0} vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="name"
            tickLine={false}
            tickMargin={12}
            fontWeight={500}
            width={30}
            interval={0}
            tick={{
              fill: "#5D6B98",
              fontSize: 10,
              fontWeight: 500,
              fontFamily: "Museo",
            }}
            label={xAxisLabel}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tickMargin={10}
            unit={unit}
            fill="#7D89B0"
            allowDecimals={false}
            tick={{
              fill: "#7D89B0",
              fontSize: 10,
              fontWeight: 500,
              fontFamily: "Museo",
              strokeWidth: 2,
              stroke: "#7D89B0",
            }}
            fontWeight={500}
            label={{
              ...yAxisLabel,
              stroke: "#7D89B0",
              strokeWidth: 0.2,
              fill: "#7D89B0",
              fontWeight: 400,
            }}
            tickFormatter={(value: number) => value.toLocaleString()}
            width={calculateYAxisWidth(highestValue)}
          />
          {hasLeftYAxis && (
            <YAxis
              yAxisId="right"
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              orientation="right"
              dataKey={leftYAxisKey}
              style={{ background: "#FF0000" }}
              allowDecimals={false}
              tick={{ fill: "#5D6B98", fontSize: 10, fontWeight: 500 }}
              width={calculateYAxisWidth(highestValue)}
              label={{
                value: leftYAxisKey,
                position: "insideBottomRight",
                angle: 90,
                dx: 55,
                dy: 40,
              }}
            />
          )}
          {/* Handle barDataKey array or single key */}
          {Array.isArray(barDataKey) ? (
            barDataKey.map((dataKey, index) => (
              <Bar
                key={dataKey.dataKey}
                dataKey={dataKey.dataKey}
                stackId="a"
                fill={dataKey.fill}
                shape={(props: BarProps) => {
                  const { fill, x, y, width, height } = props;
                  const isFirst = index === 0;
                  const isLast = index === barDataKey.length - 1;
                  const safeHeight = height ?? 0;
                  return (
                    <rect
                      fill={fill}
                      x={x}
                      y={isLast ? Number(y) : Number(y) + 0.5}
                      width={width}
                      height={
                        isLast || isFirst ? safeHeight - 1 : safeHeight - 1
                      }
                    />
                  );
                }}
                barSize={32}
              />
            ))
          ) : (
            <Bar dataKey={barDataKey} stackId="a" barSize={32} fill={fill} />
          )}
        </RBarCharts>
      </ReactPDFChart>
    </View>
  );
};

export default BarChart;
