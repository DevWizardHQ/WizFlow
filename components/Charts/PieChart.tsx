/**
 * PieChart component for category breakdown
 */

import React from "react";
import { View, Dimensions } from "react-native";
import { PieChart as RNPieChart } from "react-native-chart-kit";
import { useSettings } from "@/contexts/SettingsContext";
import { ThemedText } from "@/components/themed-text";
import { useThemeColor } from "@/hooks/use-theme-color";
import type { CategoryBreakdown } from "@/services/analyticsService";

interface PieChartProps {
  data: CategoryBreakdown[];
  width?: number;
  height?: number;
  onSlicePress?: (item: CategoryBreakdown) => void;
}

const { width: screenWidth } = Dimensions.get("window");

export function PieChart({
  data,
  width = screenWidth - 32,
  height = 200,
  onSlicePress,
}: PieChartProps) {
  const textColor = useThemeColor({}, "text");
  const { settings } = useSettings();
  //   const backgroundColor = useThemeColor({}, 'background');

  if (!data || data.length === 0) {
    return (
      <View
        style={{
          width,
          height,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgba(128,128,128,0.1)",
          borderRadius: 16,
        }}
      >
        <ThemedText style={{ opacity: 0.5 }}>
          No breakdown data available
        </ThemedText>
      </View>
    );
  }

  // Prepare data for react-native-chart-kit
  const chartData = data.map((item, index) => ({
    name: item.category,
    population: item.amount,
    color: item.color || "#FF6B6B",
    legendFontColor: textColor,
    legendFontSize: 12,
  }));

  const formatBalance = (balance: number) => {
    const prefix = balance >= 0 ? "" : "-";
    return `${prefix}${settings.currencySymbol}${Math.abs(balance).toFixed(2)}`;
  };

  return (
    <View style={{ alignItems: "center" }}>
      <RNPieChart
        data={chartData}
        width={width}
        height={height}
        chartConfig={
          {
            color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            // labelColor must be a function: (opacity)=>string
            labelColor: (opacity = 1) => textColor,
          } as any
        }
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        center={[15, 15]}
        absolute
        hasLegend={false}
      />

      {/* Custom Legend */}
      <View style={{ marginTop: 16 }}>
        {data.map((item, index) => (
          <View
            key={index}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
              paddingHorizontal: 16,
            }}
          >
            <View
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: item.color || "#FF6B6B",
                marginRight: 8,
              }}
            />
            <ThemedText style={{ flex: 1, fontSize: 14 }}>
              {item.category} ({item.percentage}%)
            </ThemedText>
            <ThemedText style={{ fontSize: 14, fontWeight: "600" }}>
              {formatBalance(item.amount)}
            </ThemedText>
          </View>
        ))}
      </View>
    </View>
  );
}
