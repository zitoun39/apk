import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import { Stack } from "expo-router";
import { Picker } from "@react-native-picker/picker";
import { Info } from "lucide-react-native";
import { router } from "expo-router";

type TemperatureUnit = "C" | "F" | "K";

interface ConversionResult {
  unit: string;
  value: string;
  label: string;
}

const temperatureUnits: { [key in TemperatureUnit]: string } = {
  C: "درجة مئوية (°C)",
  F: "فهرنهايت (°F)",
  K: "كلفن (K)",
};

const convertTemperature = (value: number, fromUnit: TemperatureUnit, toUnit: TemperatureUnit): number => {
  if (fromUnit === toUnit) return value;

  let celsius: number;
  
  switch (fromUnit) {
    case "C":
      celsius = value;
      break;
    case "F":
      celsius = (value - 32) * 5/9;
      break;
    case "K":
      celsius = value - 273.15;
      break;
    default:
      celsius = value;
  }

  switch (toUnit) {
    case "C":
      return celsius;
    case "F":
      return (celsius * 9/5) + 32;
    case "K":
      return celsius + 273.15;
    default:
      return celsius;
  }
};

export default function TemperatureConverter() {
  const [value, setValue] = useState<string>("");
  const [inputUnit, setInputUnit] = useState<TemperatureUnit>("C");
  const [results, setResults] = useState<ConversionResult[]>([]);

  const calculateConversions = (inputValue: string, fromUnit: TemperatureUnit) => {
    const numValue = parseFloat(inputValue);
    
    if (isNaN(numValue) || inputValue.trim() === "") {
      setResults([]);
      return;
    }

    const conversions: ConversionResult[] = [];

    Object.entries(temperatureUnits).forEach(([unit, label]) => {
      if (unit !== fromUnit) {
        const convertedValue = convertTemperature(numValue, fromUnit, unit as TemperatureUnit);
        conversions.push({
          unit,
          value: convertedValue.toFixed(2).replace(/\.?0+$/, ""),
          label,
        });
      }
    });

    setResults(conversions);
  };

  useEffect(() => {
    calculateConversions(value, inputUnit);
  }, [value, inputUnit]);

  const handleInfoPress = () => {
    router.push("/info-modal?title=محول درجة الحرارة&content=المعادلات المستخدمة:\\n\\nمن مئوي إلى فهرنهايت:\\nF = (C × 9/5) + 32\\n\\nمن فهرنهايت إلى مئوي:\\nC = (F - 32) × 5/9\\n\\nمن مئوي إلى كلفن:\\nK = C + 273.15\\n\\nمن كلفن إلى مئوي:\\nC = K - 273.15");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: "محول درجة الحرارة",
          headerRight: () => (
            <TouchableOpacity onPress={handleInfoPress} style={styles.infoButton}>
              <Info color="#1e40af" size={24} />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>القيمة المدخلة</Text>
          
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={setValue}
              placeholder="أدخل درجة الحرارة"
              keyboardType="numeric"
              placeholderTextColor="#64748b"
            />
          </View>

          <View style={styles.pickerContainer}>
            <Text style={styles.pickerLabel}>الوحدة:</Text>
            <Picker
              selectedValue={inputUnit}
              onValueChange={(itemValue: TemperatureUnit) => setInputUnit(itemValue)}
              style={styles.picker}
            >
              {Object.entries(temperatureUnits).map(([unit, label]) => (
                <Picker.Item key={unit} label={label} value={unit} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.outputSection}>
          <Text style={styles.sectionTitle}>النتائج المحولة</Text>
          
          {results.length > 0 ? (
            results.map((result, index) => (
              <View key={index} style={styles.resultCard}>
                <Text style={styles.resultValue}>{result.value}</Text>
                <Text style={styles.resultUnit}>{result.label}</Text>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>أدخل قيمة لرؤية النتائج</Text>
            </View>
          )}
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
  inputSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 16,
    textAlign: "right",
  },
  inputContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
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
  input: {
    padding: 16,
    fontSize: 18,
    color: "#1e293b",
    textAlign: "right",
  },
  pickerContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  pickerLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginTop: 12,
    marginBottom: 8,
    textAlign: "right",
  },
  picker: {
    height: 50,
  },
  outputSection: {
    flex: 1,
  },
  resultCard: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  resultValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0891b2",
  },
  resultUnit: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "right",
  },
  emptyState: {
    backgroundColor: "#ffffff",
    padding: 40,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  emptyText: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
  },
  infoButton: {
    padding: 8,
  },
});