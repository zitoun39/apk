import React, { useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { Info } from "lucide-react-native";
import { router } from "expo-router";
import { useCalculator } from "@/contexts/CalculatorContext";

export default function LSICalculatorScreen() {
  const { lsiCalculator, setLSICalculator, calculateLSI } = useCalculator();

  useEffect(() => {
    const { pH, temperature, tds, calciumHardness, alkalinity } = lsiCalculator;
    if (pH && temperature && tds && calciumHardness && alkalinity) {
      calculateLSI(pH, temperature, tds, calciumHardness, alkalinity);
    }
  }, [
    lsiCalculator.pH,
    lsiCalculator.temperature,
    lsiCalculator.tds,
    lsiCalculator.calciumHardness,
    lsiCalculator.alkalinity,
    calculateLSI,
  ]);

  const handleInputChange = (field: keyof typeof lsiCalculator, value: string) => {
    setLSICalculator({ [field]: value });
  };

  const showInfo = () => {
    router.push({
      pathname: "/info-modal",
      params: {
        title: "مؤشر لانجليير للتشبع",
        formula: "LSI = pH - pHs\n\nحيث:\npHs = (9.3 + A + B) - (C + D)\n\nA = (log₁₀(TDS) - 1) / 10\nB = -13.12 × log₁₀(T + 273) + 34.55\nC = log₁₀(Ca²⁺) - 0.4\nD = log₁₀(Alkalinity)\n\nالتفسير:\nLSI > 0: قابلية للترسيب\nLSI < 0: قابلية للتآكل\nLSI ≈ 0: ماء متوازن",
      },
    });
  };

  const getInterpretationColor = () => {
    if (lsiCalculator.interpretation === "الماء له قابلية للترسيب") {
      return "#dc2626"; // Red for scaling
    } else if (lsiCalculator.interpretation === "الماء له قابلية للتآكل") {
      return "#ea580c"; // Orange for corrosive
    } else {
      return "#16a34a"; // Green for balanced
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>المدخلات</Text>
            <TouchableOpacity onPress={showInfo} style={styles.infoButton}>
              <Info color="#0891b2" size={20} />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>قيمة الأس الهيدروجيني (pH)</Text>
            <TextInput
              style={styles.textInput}
              value={lsiCalculator.pH}
              onChangeText={(value) => handleInputChange("pH", value)}
              placeholder="مثال: 7.5"
              keyboardType="numeric"
              placeholderTextColor="#94a3b8"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>درجة الحرارة (°C)</Text>
            <TextInput
              style={styles.textInput}
              value={lsiCalculator.temperature}
              onChangeText={(value) => handleInputChange("temperature", value)}
              placeholder="مثال: 25"
              keyboardType="numeric"
              placeholderTextColor="#94a3b8"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>مجموع الأملاح الذائبة (ppm)</Text>
            <TextInput
              style={styles.textInput}
              value={lsiCalculator.tds}
              onChangeText={(value) => handleInputChange("tds", value)}
              placeholder="مثال: 500"
              keyboardType="numeric"
              placeholderTextColor="#94a3b8"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>عسر الكالسيوم (ppm as CaCO3)</Text>
            <TextInput
              style={styles.textInput}
              value={lsiCalculator.calciumHardness}
              onChangeText={(value) => handleInputChange("calciumHardness", value)}
              placeholder="مثال: 150"
              keyboardType="numeric"
              placeholderTextColor="#94a3b8"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>القلوية (ppm as CaCO3)</Text>
            <TextInput
              style={styles.textInput}
              value={lsiCalculator.alkalinity}
              onChangeText={(value) => handleInputChange("alkalinity", value)}
              placeholder="مثال: 120"
              keyboardType="numeric"
              placeholderTextColor="#94a3b8"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>النتيجة</Text>
          
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>مؤشر لانجليير (LSI)</Text>
            <Text style={styles.resultValue}>
              {lsiCalculator.lsi || "أدخل جميع القيم"}
            </Text>
          </View>

          {lsiCalculator.interpretation && (
            <View style={[styles.interpretationContainer, { borderColor: getInterpretationColor() }]}>
              <Text style={[styles.interpretationText, { color: getInterpretationColor() }]}>
                {lsiCalculator.interpretation}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>تفسير النتائج:</Text>
          <Text style={styles.infoText}>
            <Text style={[styles.infoText, { color: "#dc2626", fontWeight: "bold" }]}>
              LSI {">"} 0:
            </Text>
            {" "}الماء له قابلية للترسيب (تكوين قشور)
          </Text>
          <Text style={styles.infoText}>
            <Text style={[styles.infoText, { color: "#ea580c", fontWeight: "bold" }]}>
              LSI {"<"} 0:
            </Text>
            {" "}الماء له قابلية للتآكل
          </Text>
          <Text style={styles.infoText}>
            <Text style={[styles.infoText, { color: "#16a34a", fontWeight: "bold" }]}>
              LSI ≈ 0:
            </Text>
            {" "}الماء متوازن (مثالي)
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e293b",
  },
  infoButton: {
    padding: 4,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
    textAlign: "right",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: "#f9fafb",
    textAlign: "right",
    color: "#1e293b",
  },
  resultContainer: {
    backgroundColor: "#f0f9ff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#0891b2",
    marginBottom: 16,
  },
  resultLabel: {
    fontSize: 16,
    color: "#0891b2",
    fontWeight: "600",
    marginBottom: 8,
  },
  resultValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0891b2",
    textAlign: "center",
  },
  interpretationContainer: {
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 2,
    backgroundColor: "#ffffff",
  },
  interpretationText: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  infoSection: {
    backgroundColor: "#fef3c7",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#92400e",
    marginBottom: 12,
    textAlign: "right",
  },
  infoText: {
    fontSize: 14,
    color: "#92400e",
    marginBottom: 8,
    textAlign: "right",
    lineHeight: 20,
  },
});