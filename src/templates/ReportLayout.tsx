import { Document, Font, Image, Page, Text, View } from "@react-pdf/renderer";
import fs from "fs";
import React from "react";
import { convertDateTimeToUTC } from "../utils/timeFormatter";
import BarChart from "./components/BarChart";
import PaginatedTable from "./components/PaginatedTable";
import DonutChart from "./components/DonutChart";
import ReportFooter from "./components/ReportFooter";
import ReportTable from "./components/ReportsTable";
import {
  formatListWithAnd,
  formatUnderScoreStrings,
  getAssignmentLabel,
  getFillColor,
} from "./helpers";
import { styles } from "./styles";
import {
  GenericReport,
  ReportCategory,
  ReportLocationScope,
  ReportType,
} from "./types";

Font.register({
  family: "Museo",
  fonts: [
    { src: "assets/fonts/museo-sans/museosans-400-webfont.ttf" },
    {
      fontWeight: 300,
      src: "assets/fonts/museo-sans/museosans-300-webfont.ttf",
    },
    {
      fontWeight: 500,
      src: "assets/fonts/museo-sans/museosans-500-webfont.ttf",
    },
    {
      fontWeight: 700,
      src: "assets/fonts/museo-sans/museosans-700-webfont.ttf",
    },
    {
      fontWeight: 900,
      src: "assets/fonts/museo-sans/museosans-900-webfont.ttf",
    },
  ],
});

const logoBase64 = fs.readFileSync("assets/images/logo-sample.png", {
  encoding: "base64",
});

interface ReportLayoutProps {
  title: string;
  children: React.ReactNode;
}

const reportOverview: GenericReport = {
  id: "report_12345",
  name: "Monthly Operations Report",
  dateFrom: "2025-08-01T00:00:00Z",
  dateTo: "2025-08-31T23:59:59Z",
  type: ReportType.GENERIC,
  category: ReportCategory.ON_DEMAND,
  locationScope: ReportLocationScope.ORGANIZATION,
  currency: "USD",
  createdAt: "2025-09-01T10:30:00Z",
  updatedAt: "2025-09-01T10:30:00Z",
  organizationId: "org_789",
  locationId: "location_456",
  generatedByUserId: "user_101",
  location: {
    id: "location_456",
    name: "Main Operations Center",
    description: "Primary operational location",
  },
  departments: [
    { id: "dept_1", name: "Operations Department A" },
    { id: "dept_2", name: "Operations Department B" },
  ],
  teams: [
    { id: "team_1", name: "Processing Team" },
    { id: "team_2", name: "Quality Team" },
  ],
  generatedBy: {
    id: "user_101",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
  },
  distributedTo: [
    { id: "dist_1", email: "manager@example.com", userType: "MANAGER" },
    { id: "dist_2", email: "team.lead@example.com", userType: "TEAM_LEAD" },
  ],
  categories: ["PERFORMANCE", "QUALITY", "OPERATIONS"],
  priorities: ["HIGH", "MEDIUM", "LOW"],
  summaryByFactor: [
    { factor: "Performance Issues", value: 10 },
    { factor: "Quality Concerns", value: 15 },
    { factor: "Process Delays", value: 5 },
  ],
  priorityChart: [
    { factor: "Performance Issues", High: 4, Medium: 5, Low: 1 },
    { factor: "Quality Concerns", High: 3, Medium: 7, Low: 5 },
    { factor: "Process Delays", High: 1, Medium: 2, Low: 2 },
  ],
  timeByFactor: [
    { factor: "Performance Issues", duration: 25 },
    { factor: "Quality Concerns", duration: 40 },
    { factor: "Process Delays", duration: 15 },
  ],
  timeByPriority: [
    { priority: "High", duration: 30 },
    { priority: "Medium", duration: 35 },
    { priority: "Low", duration: 15 },
  ],
  itemCount: [
    { month: "Aug 2025", value: 30 },
    { month: "Jul 2025", value: 25 },
    { month: "Jun 2025", value: 20 },
  ],
  persistingItems: [
    {
      identifier: "ITEM001",
      category: "Performance",
      priority: "HIGH",
      triggerDate: "2025-08-10T12:00:00Z",
      trigger: "Threshold exceeded",
      timeInStatus: "15 days",
    },
    {
      identifier: "ITEM002",
      category: "Quality",
      priority: "MEDIUM",
      triggerDate: "2025-08-05T09:00:00Z",
      trigger: "Standard deviation detected",
      timeInStatus: "20 days",
    },
  ],
  persistingColumns: [
    { header: "Identifier", accessor: "identifier", flex: 1 },
    { header: "Item Type", accessor: "itemType", flex: 1 },
    { header: "Category", accessor: "category", flex: 1 },
    { header: "Trigger", accessor: "trigger", flex: 2 },
    { header: "Duration", accessor: "duration", flex: 1 },
    { header: "Status", accessor: "status", flex: 1 },
  ],
  history: [
    {
      identifier: "ITEM001",
      itemType: "Process Unit",
      category: "Performance",
      trigger: "Threshold exceeded",
      duration: "10 days",
      status: "Active",
    },
    {
      identifier: "ITEM002",
      itemType: "Component",
      category: "Quality",
      trigger: "Standard deviation detected",
      duration: "5 days",
      status: "Resolved",
    },
    {
      identifier: "ITEM003",
      itemType: "System",
      category: "Operations",
      trigger: "Process deviation detected",
      duration: "7 days",
      status: "Active",
    },
    {
      identifier: "ITEM004",
      itemType: "Process Unit",
      category: "Performance",
      trigger: "Level below threshold",
      duration: "12 days",
      status: "Active",
    },
    {
      identifier: "ITEM005",
      itemType: "Equipment",
      category: "Quality",
      trigger: "Variation detected",
      duration: "3 days",
      status: "Resolved",
    },
    {
      identifier: "ITEM006",
      itemType: "Component",
      category: "Operations",
      trigger: "Flow rate anomaly",
      duration: "8 days",
      status: "Active",
    },
    {
      identifier: "ITEM007",
      itemType: "Process Unit",
      category: "Performance",
      trigger: "Pressure above limit",
      duration: "15 days",
      status: "Active",
    },
    {
      identifier: "ITEM008",
      itemType: "Equipment",
      category: "Quality",
      trigger: "Current spike detected",
      duration: "4 days",
      status: "Resolved",
    },
    {
      identifier: "ITEM009",
      itemType: "System",
      category: "Performance",
      trigger: "Temperature anomaly",
      duration: "6 days",
      status: "Active",
    },
  ],
  historyColumns: [
    { header: "Identifier", accessor: "identifier", flex: 1 },
    { header: "Item Type", accessor: "itemType", flex: 1 },
    { header: "Category", accessor: "category", flex: 1 },
    { header: "Trigger", accessor: "trigger", flex: 2 },
    { header: "Duration", accessor: "duration", flex: 1 },
    { header: "Status", accessor: "status", flex: 1 },
  ],
};

export const ReportLayout = ({ title, children }: ReportLayoutProps) => {
  const dateRange = `${convertDateTimeToUTC(
    reportOverview?.dateFrom,
    "dd MMM ‘yy",
  )} - ${convertDateTimeToUTC(reportOverview?.dateTo, "dd MMM ‘yy")}`;
  const dateCreatedAt = `${convertDateTimeToUTC(
    reportOverview?.createdAt,
    "dd MMM ‘yy",
  )}`;
  const distributedFor =
    reportOverview.distributedTo?.length > 1 ? "External" : "Internal";
  const locationScope = getAssignmentLabel(reportOverview?.locationScope);
  const mappedCategories = (reportOverview?.categories || [])
    .map((category) => formatUnderScoreStrings(category))
    .join(", ");
  const priorityLevels = reportOverview.priorities
    ?.map(formatUnderScoreStrings)
    .join(", ");
  const departments = Array.isArray(reportOverview.departments)
    ? formatListWithAnd(reportOverview?.departments?.map((dept) => dept.name))
    : "-";
  const teams = Array.isArray(reportOverview.teams)
    ? formatListWithAnd(reportOverview?.teams?.map((team) => team.name))
    : "-";
  const reportFooterData = {
    createdOn: `${convertDateTimeToUTC(
      reportOverview?.createdAt,
      "dd MMM ‘yy • HH:mm",
    ).replace(/•/g, "at")}`,
    generatedBy: `${reportOverview?.generatedBy?.firstName} ${reportOverview?.generatedBy?.lastName}`,
    logoBase64,
  };

  return (
    <Document>
      <Page size="A4" style={{ ...styles.page }}>
        <View
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "94vh",
          }}
        >
          <View>
            <View>
              <Image
                src={`data:image/png;base64,${logoBase64}`}
                style={styles.image}
              />
              <Text style={styles.reportHeader}>{title}</Text>
            </View>
            <View
              style={{ ...styles.card, flexDirection: "column", flexShrink: 2 }}
            >
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  flexWrap: "wrap",
                  backgroundColor: "white",
                  maxHeight: 347,
                }}
              >
                <View
                  style={{
                    width: "50%",
                    marginBottom: "32px",
                    flexDirection: "column",
                    gap: "10px",
                    maxHeight: 547,
                  }}
                >
                  <Text style={styles.header}>Report Details:</Text>
                  <Text style={styles.label}>
                    Date Range: <Text style={styles.value}>{dateRange}</Text>
                  </Text>
                  <Text style={styles.label}>
                    Date of Report Run:{" "}
                    <Text style={styles.value}>{dateCreatedAt}</Text>
                  </Text>
                </View>
                <View
                  style={{
                    width: "50%",
                    marginBottom: "32px",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <Text style={styles.header}>Category Details:</Text>
                  <Text style={styles.label}>
                    Categories:{" "}
                    <Text style={styles.value}>{mappedCategories}</Text>
                  </Text>
                  <Text style={styles.label}>
                    Priority: <Text style={styles.value}>{priorityLevels}</Text>
                  </Text>
                </View>
                <View
                  style={{
                    width: "50%",
                    flexDirection: "column",
                    gap: "10px",
                    backgroundColor: "white",
                    paddingRight: 10,
                  }}
                >
                  <Text style={styles.header}>Location Details:</Text>
                  <Text style={styles.label}>
                    Location:{" "}
                    <Text style={styles.value}>
                      {reportOverview?.location?.name}
                    </Text>
                  </Text>
                  <Text style={styles.label}>
                    Scope: <Text style={styles.value}>{locationScope}</Text>
                  </Text>
                  <Text style={styles.label}>
                    Department(s):{" "}
                    <Text style={styles.value}>{departments}</Text>
                  </Text>
                  <Text style={styles.label}>
                    Team(s): <Text style={styles.value}>{teams}</Text>
                  </Text>
                </View>
                <View
                  style={{ width: "50%", flexDirection: "column", gap: "10px" }}
                >
                  <Text style={styles.header}>Distribution Details:</Text>
                  <Text style={styles.label}>
                    Type: <Text style={styles.value}>{distributedFor}</Text>
                  </Text>
                  <Text style={styles.label}>
                    Email(s):{" "}
                    <Text style={styles.value}>
                      {reportOverview?.distributedTo
                        ?.map((user) => user.email)
                        .join(", ")}
                    </Text>
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <ReportFooter {...reportFooterData} />
        </View>
      </Page>
      <Page size="A4" style={styles.page}>
        <View
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "90vh",
          }}
        >
          <View style={styles.card}>
            <Text style={{ ...styles.header, marginBottom: 12 }}>
              Summary of Items by Factor
            </Text>
            <DonutChart
              data={reportOverview.summaryByFactor}
              dataKey="value"
              label="Items"
              width={200}
            />
          </View>
          <View style={styles.card}>
            <Text style={{ ...styles.header, marginBottom: 24 }}>
              Summary of Items by Priority
            </Text>
            <View style={{ display: "flex", flexDirection: "column" }}>
              <View
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignSelf: "flex-end",
                  justifyContent: "center",
                  alignContent: "center",
                  gap: 12,
                }}
              >
                {["High", "Medium", "Low"].map((level) => (
                  <View
                    key={level}
                    style={{ display: "flex", flexDirection: "row" }}
                  >
                    <View
                      style={{
                        ...styles.circle,
                        backgroundColor: getFillColor(level),
                        height: 8,
                        width: 8,
                      }}
                    />
                    <Text style={{ color: "#7D89B0" }}>{level}</Text>
                  </View>
                ))}
              </View>
              <BarChart
                data={reportOverview.priorityChart}
                barDataKey={[
                  { fill: getFillColor("High"), dataKey: "High" },
                  { fill: getFillColor("Medium"), dataKey: "Medium" },
                  { fill: getFillColor("Low"), dataKey: "Low" },
                ]}
                xAxisLabel={{
                  value: "Factor",
                  position: "outsideBottom",
                  offset: -5,
                  dy: 30,
                }}
                hasLegend={false}
                yAxisLabel={{
                  value: "Item Count",
                  angle: -90,
                  position: "outsideLeft",
                  offset: 0,
                  dx: -150,
                  dy: -100,
                }}
              />
            </View>
          </View>
        </View>
      </Page>
      <Page size="A4" style={styles.page}>
        <View
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "90vh",
          }}
        >
          <View style={styles.card}>
            <View
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                marginBottom: 32,
              }}
            >
              <Text style={styles.header}>Time Spent per Factor</Text>
              <Text style={styles.label}>
                Total time recorded per factor, for all criticality levels and
                items selected.
              </Text>
            </View>
            <BarChart
              data={reportOverview.timeByFactor}
              barDataKey="duration"
              xAxisLabel={{
                value: "Factor",
                position: "outsideBottom",
                offset: -5,
                dy: 30,
              }}
              unit="h"
              yAxisLabel={{
                value: "Duration (Hours)",
                angle: -90,
                position: "insideLeft",
                offset: 0,
                dx: -180,
                dy: -100,
              }}
              hasLegend={false}
            />
          </View>
          <View style={styles.card}>
            <Text style={{ ...styles.header, marginBottom: 32 }}>
              Time Spent by Priority
            </Text>
            <BarChart
              data={reportOverview.timeByPriority}
              barDataKey="duration"
              xAxisLabel={{
                value: "Priority",
                position: "outsideBottom",
                offset: -5,
                dy: 30,
              }}
              yAxisLabel={{
                value: "Duration (Hours)",
                angle: -90,
                position: "outsideLeft",
                offset: 0,
                dx: -150,
                dy: -100,
              }}
              unit="h"
              fill="#60436e"
              hasLegend={false}
            />
          </View>
        </View>
      </Page>
      <Page size="A4" style={styles.page}>
        <ReportTable
          data={reportOverview.persistingItems}
          columns={reportOverview.persistingColumns}
          title="Persisting Items"
          description={`Showcasing the ${reportOverview.persistingItems.length} items that have been in a specific state for the longest period of time`}
        />
      </Page>
      <Page size="A4" style={styles.page}>
        <View style={styles.card}>
          <View style={{ paddingHorizontal: 24 }}>
            <View
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                marginBottom: 32,
              }}
            >
              <Text style={styles.header}>Item Count</Text>
              <Text style={styles.label}>
                The graph showcases the count of items over the selected period
              </Text>
            </View>
            <BarChart
              data={reportOverview.itemCount}
              barDataKey="value"
              margin={{ bottom: 10, left: 80, right: 80, top: 20 }}
              hasLegend={false}
              width={500}
              fill="#694C76"
              xAxisLabel={{
                value: `Time (Months)`,
                position: "insideBottom",
                offset: -5,
                dy: 20,
              }}
              yAxisLabel={{
                value: "Item Count",
                angle: -90,
                position: "insideBottomLeft",
                offset: 0,
                dx: -170,
                dy: -180,
              }}
            />
          </View>
        </View>
      </Page>
      <PaginatedTable
        data={reportOverview.history}
        columns={reportOverview.historyColumns}
        title="Item History"
        description="History of all items for the selected period"
        hasFooter
        reportFooterData={reportFooterData}
      />
      {children}
    </Document>
  );
};
