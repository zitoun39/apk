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

export default function TDSConverterScreen() {
  const { tdsConverter, setTDSConverter, calculateTDS } = useCalculator();

  useEffect(() => {
    if (tdsConverter.value && tdsConverter.conversionFactor) {
      calculateTDS(tdsConverter.value, tdsConverter.inputUnit, tdsConverter.conversionFactor);
    }
  }, [tdsConverter.value, tdsConverter.inputUnit, tdsConverter.conversionFactor, calculateTDS]);

  const handleValueChange = (value: string) => {
    setTDSConverter({ value });
  };

  const handleFactorChange = (factor: string) => {
    setTDSConverter({ conversionFactor: factor });
  };

  const toggleInputUnit = () => {
    const newUnit = tdsConverter.inputUnit === "conductivity" ? "tds" : "conductivity";
    setTDSConverter({ inputUnit: newUnit });
  };

  const showInfo = () => {
    router.push({
      pathname: "/info-modal",
      params: {
        title: "محول TDS والناقلية",
        formula: "إذا كان المدخل الناقلية: TDS (ppm) = EC (µS/cm) × K\nإذا كان المدخل TDS: EC (µS/cm) = TDS (ppm) ÷ K\n\nحيث K هو معامل التحويل (افتراضي: 0.64)",
      },
    });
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
            <Text style={styles.inputLabel}>القيمة</Text>
            <TextInput
              style={styles.textInput}
              value={tdsConverter.value}
              onChangeText={handleValueChange}
              placeholder="أدخل القيمة"
              keyboardType="numeric"
              placeholderTextColor="#94a3b8"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>نوع المدخل</Text>
            <TouchableOpacity style={styles.unitSelector} onPress={toggleInputUnit}>
              <Text style={styles.unitText}>
                {tdsConverter.inputUnit === "conductivity" ? "الناقلية (µS/cm)" : "TDS (ppm)"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>معامل التحويل (K)</Text>
            <TextInput
              style={styles.textInput}
              value={tdsConverter.conversionFactor}
              onChangeText={handleFactorChange}
              placeholder="0.64"
              keyboardType="numeric"
              placeholderTextColor="#94a3b8"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>النتيجة</Text>
          <View style={styles.resultContainer}>
            <Text style={styles.resultValue}>
              {tdsConverter.result || "أدخل القيم للحصول على النتيجة"}
            </Text>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>معلومات مفيدة:</Text>
          <Text style={styles.infoText}>
            • معامل التحويل الافتراضي (0.64) مناسب لمعظم المياه الطبيعية
          </Text>
          <Text style={styles.infoText}>
            • قد يختلف المعامل حسب نوع الأملاح الذائبة في الماء
          </Text>
          <Text style={styles.infoText}>
            • TDS: مجموع الأملاح الذائبة (Total Dissolved Solids)
          </Text>
          <Text style={styles.infoText}>
            • EC: الناقلية الكهربائية (Electrical Conductivity)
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
  unitSelector: {
    borderWidth: 1,
    borderColor: "#0891b2",
    borderRadius: 12,
    padding: 16,
    backgroundColor: "#f0f9ff",
  },
  unitText: {
    fontSize: 16,
    color: "#0891b2",
    fontWeight: "600",
    textAlign: "center",
  },
  resultContainer: {
    backgroundColor: "#f0f9ff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#0891b2",
  },
  resultValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0891b2",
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