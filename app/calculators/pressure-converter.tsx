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

type PressureUnit = "bar" | "psi" | "kPa" | "atm";

interface ConversionResult {
  unit: string;
  value: string;
  label: string;
}

const pressureUnits: { [key in PressureUnit]: { label: string; toBar: number } } = {
  bar: { label: "بار (bar)", toBar: 1 },
  psi: { label: "رطل لكل بوصة مربعة (psi)", toBar: 0.0689476 },
  kPa: { label: "كيلو باسكال (kPa)", toBar: 0.01 },
  atm: { label: "ضغط جوي (atm)", toBar: 1.01325 },
};

export default function PressureConverter() {
  const [value, setValue] = useState<string>("");
  const [inputUnit, setInputUnit] = useState<PressureUnit>("bar");
  const [results, setResults] = useState<ConversionResult[]>([]);

  const calculateConversions = (inputValue: string, fromUnit: PressureUnit) => {
    const numValue = parseFloat(inputValue);
    
    if (isNaN(numValue) || inputValue.trim() === "") {
      setResults([]);
      return;
    }

    const barValue = numValue * pressureUnits[fromUnit].toBar;
    const conversions: ConversionResult[] = [];

    Object.entries(pressureUnits).forEach(([unit, config]) => {
      if (unit !== fromUnit) {
        const convertedValue = barValue / config.toBar;
        conversions.push({
          unit,
          value: convertedValue.toFixed(6).replace(/\.?0+$/, ""),
          label: config.label,
        });
      }
    });

    setResults(conversions);
  };

  useEffect(() => {
    calculateConversions(value, inputUnit);
  }, [value, inputUnit]);

  const handleInfoPress = () => {
    router.push("/info-modal?title=محول الضغط&content=معاملات التحويل القياسية:\\n\\n1 بار = 14.5038 psi\\n1 بار = 100 kPa\\n1 atm = 1.01325 بار\\n\\nهذه الوحدات ضرورية جداً في محطات التحلية التي تعمل بالضغط العالي مثل تقنية التناضح العكسي (RO).");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: "محول الضغط",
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
              placeholder="أدخل قيمة الضغط"
              keyboardType="numeric"
              placeholderTextColor="#64748b"
            />
          </View>

          <View style={styles.pickerContainer}>
            <Text style={styles.pickerLabel}>الوحدة:</Text>
            <Picker
              selectedValue={inputUnit}
              onValueChange={(itemValue: PressureUnit) => setInputUnit(itemValue)}
              style={styles.picker}
            >
              {Object.entries(pressureUnits).map(([unit, config]) => (
                <Picker.Item key={unit} label={config.label} value={unit} />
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