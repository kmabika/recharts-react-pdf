import { View, Text } from "@react-pdf/renderer";
import { styles } from "../styles";

type Metric = {
  title: string;
  value: number;
  unit: string;
};
const MetricCard = ({ metric }: { metric: Metric }) => {
  return (
    <View style={styles.metricBox} key={metric.title}>
      <Text style={styles.metricTitle}>{metric.title}</Text>
      <Text style={styles.metricValue}>{metric.value}</Text>
      <Text style={styles.metricUnit}>{metric.unit}</Text>
    </View>
  );
};

export default MetricCard;
