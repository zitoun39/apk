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

type FlowVariable = "Q" | "V" | "A";

interface FlowInputs {
  Q: string; // Flow rate (m³/s)
  V: string; // Velocity (m/s)
  A: string; // Area (m²)
  diameter: string; // Diameter for area calculation (m)
}

export default function ProcessFlow() {
  const [selectedVariable, setSelectedVariable] = useState<FlowVariable>("Q");
  const [inputs, setInputs] = useState<FlowInputs>({
    Q: "",
    V: "",
    A: "",
    diameter: "",
  });
  const [result, setResult] = useState<string>("");
  const [calculatedArea, setCalculatedArea] = useState<string>("");

  const variableLabels: { [key in FlowVariable]: string } = {
    Q: "معدل التدفق (m³/s)",
    V: "السرعة (m/s)",
    A: "المساحة (m²)",
  };

  const calculateArea = (diameter: string) => {
    const d = parseFloat(diameter);
    if (isNaN(d) || d <= 0) {
      setCalculatedArea("");
      return "";
    }
    const area = Math.PI * (d / 2) ** 2;
    const areaStr = area.toFixed(6).replace(/\.?0+$/, "");
    setCalculatedArea(areaStr);
    return areaStr;
  };

  const calculateResult = () => {
    let Q = parseFloat(inputs.Q);
    let V = parseFloat(inputs.V);
    let A = parseFloat(inputs.A);

    // If diameter is provided, calculate area
    if (inputs.diameter && !inputs.A) {
      const calculatedA = calculateArea(inputs.diameter);
      if (calculatedA) {
        A = parseFloat(calculatedA);
      }
    }

    let calculatedValue: number;
    let unit: string;

    switch (selectedVariable) {
      case "Q":
        if (isNaN(V) || isNaN(A) || V <= 0 || A <= 0) {
          setResult("");
          return;
        }
        calculatedValue = V * A;
        unit = "m³/s";
        break;
      case "V":
        if (isNaN(Q) || isNaN(A) || Q <= 0 || A <= 0) {
          setResult("");
          return;
        }
        calculatedValue = Q / A;
        unit = "m/s";
        break;
      case "A":
        if (isNaN(Q) || isNaN(V) || Q <= 0 || V <= 0) {
          setResult("");
          return;
        }
        calculatedValue = Q / V;
        unit = "m²";
        break;
      default:
        setResult("");
        return;
    }

    setResult(`${calculatedValue.toFixed(6).replace(/\.?0+$/, "")} ${unit}`);
  };

  useEffect(() => {
    calculateResult();
  }, [inputs, selectedVariable, calculatedArea]);

  useEffect(() => {
    if (inputs.diameter) {
      calculateArea(inputs.diameter);
    } else {
      setCalculatedArea("");
    }
  }, [inputs.diameter]);

  const updateInput = (field: keyof FlowInputs, value: string) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const handleInfoPress = () => {
    router.push("/info-modal?title=حسابات تدفق العمليات&content=معادلة التدفق الأساسية:\\n\\nQ = V × A\\n\\nحيث:\\nQ = معدل التدفق الحجمي (m³/s)\\nV = سرعة المائع (m/s)\\nA = مساحة المقطع العرضي (m²)\\n\\nلحساب المساحة من القطر:\\nA = π × (d/2)²\\n\\nحيث d = قطر الأنبوب (m)");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: "حسابات تدفق العمليات",
          headerRight: () => (
            <TouchableOpacity onPress={handleInfoPress} style={styles.infoButton}>
              <Info color="#1e40af" size={24} />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>اختر المتغير المطلوب حسابه</Text>
          
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={selectedVariable}
              onValueChange={(itemValue: FlowVariable) => setSelectedVariable(itemValue)}
              style={styles.picker}
            >
              {Object.entries(variableLabels).map(([key, label]) => (
                <Picker.Item key={key} label={label} value={key} />
              ))}
            </Picker>
          </View>

          <Text style={styles.sectionTitle}>أدخل قيم المتغيرات</Text>
          
          {/* Flow Rate Input */}
          {selectedVariable !== "Q" && (
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>معدل التدفق (m³/s):</Text>
              <TextInput
                style={styles.input}
                value={inputs.Q}
                onChangeText={(value) => updateInput("Q", value)}
                placeholder="أدخل معدل التدفق"
                keyboardType="numeric"
                placeholderTextColor="#64748b"
              />
            </View>
          )}

          {/* Velocity Input */}
          {selectedVariable !== "V" && (
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>السرعة (m/s):</Text>
              <TextInput
                style={styles.input}
                value={inputs.V}
                onChangeText={(value) => updateInput("V", value)}
                placeholder="أدخل السرعة"
                keyboardType="numeric"
                placeholderTextColor="#64748b"
              />
            </View>
          )}

          {/* Area Input */}
          {selectedVariable !== "A" && (
            <>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>المساحة (m²):</Text>
                <TextInput
                  style={styles.input}
                  value={inputs.A}
                  onChangeText={(value) => updateInput("A", value)}
                  placeholder="أدخل المساحة مباشرة"
                  keyboardType="numeric"
                  placeholderTextColor="#64748b"
                />
              </View>

              <Text style={styles.orText}>أو</Text>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>قطر الأنبوب (m):</Text>
                <TextInput
                  style={styles.input}
                  value={inputs.diameter}
                  onChangeText={(value) => updateInput("diameter", value)}
                  placeholder="أدخل القطر لحساب المساحة"
                  keyboardType="numeric"
                  placeholderTextColor="#64748b"
                />
                {calculatedArea && (
                  <Text style={styles.calculatedText}>
                    المساحة المحسوبة: {calculatedArea} m²
                  </Text>
                )}
              </View>
            </>
          )}
        </View>

        <View style={styles.outputSection}>
          <Text style={styles.sectionTitle}>النتيجة</Text>
          
          {result ? (
            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>{variableLabels[selectedVariable]}:</Text>
              <Text style={styles.resultValue}>{result}</Text>
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>أدخل جميع القيم المطلوبة للحساب</Text>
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
  pickerContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  picker: {
    height: 50,
  },
  inputContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
    textAlign: "right",
  },
  input: {
    fontSize: 18,
    color: "#1e293b",
    textAlign: "right",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    paddingBottom: 8,
  },
  orText: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
    marginVertical: 8,
    fontStyle: "italic",
  },
  calculatedText: {
    fontSize: 14,
    color: "#0891b2",
    marginTop: 8,
    textAlign: "right",
    fontWeight: "600",
  },
  outputSection: {
    flex: 1,
  },
  resultCard: {
    backgroundColor: "#ffffff",
    padding: 24,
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
  resultLabel: {
    fontSize: 18,
    color: "#64748b",
    marginBottom: 8,
    textAlign: "center",
  },
  resultValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0891b2",
    textAlign: "center",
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