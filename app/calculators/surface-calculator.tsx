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

type ShapeType = "square" | "rectangle" | "circle";

interface ShapeConfig {
  label: string;
  inputs: string[];
  calculate: (values: number[]) => number;
}

const shapes: { [key in ShapeType]: ShapeConfig } = {
  square: {
    label: "مربع",
    inputs: ["طول الضلع"],
    calculate: ([side]) => side * side,
  },
  rectangle: {
    label: "مستطيل",
    inputs: ["الطول", "العرض"],
    calculate: ([length, width]) => length * width,
  },
  circle: {
    label: "دائرة",
    inputs: ["نصف القطر"],
    calculate: ([radius]) => Math.PI * radius * radius,
  },
};

export default function SurfaceCalculator() {
  const [selectedShape, setSelectedShape] = useState<ShapeType>("square");
  const [inputValues, setInputValues] = useState<string[]>([]);
  const [area, setArea] = useState<string>("");

  useEffect(() => {
    const inputCount = shapes[selectedShape].inputs.length;
    setInputValues(new Array(inputCount).fill(""));
    setArea("");
  }, [selectedShape]);

  const calculateArea = () => {
    const numValues = inputValues.map(val => parseFloat(val));
    
    if (numValues.some(val => isNaN(val) || val <= 0)) {
      setArea("");
      return;
    }

    const result = shapes[selectedShape].calculate(numValues);
    setArea(result.toFixed(4).replace(/\.?0+$/, ""));
  };

  useEffect(() => {
    calculateArea();
  }, [inputValues, selectedShape]);

  const updateInputValue = (index: number, value: string) => {
    const newValues = [...inputValues];
    newValues[index] = value;
    setInputValues(newValues);
  };

  const handleInfoPress = () => {
    router.push("/info-modal?title=حاسبة المساحة&content=المعادلات المستخدمة:\\n\\nالمربع: المساحة = طول الضلع × طول الضلع\\n\\nالمستطيل: المساحة = الطول × العرض\\n\\nالدائرة: المساحة = π × نصف القطر²\\n\\nحيث π = 3.14159...");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: "حاسبة المساحة",
          headerRight: () => (
            <TouchableOpacity onPress={handleInfoPress} style={styles.infoButton}>
              <Info color="#1e40af" size={24} />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>اختر الشكل الهندسي</Text>
          
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={selectedShape}
              onValueChange={(itemValue: ShapeType) => setSelectedShape(itemValue)}
              style={styles.picker}
            >
              {Object.entries(shapes).map(([key, config]) => (
                <Picker.Item key={key} label={config.label} value={key} />
              ))}
            </Picker>
          </View>

          <Text style={styles.sectionTitle}>أدخل الأبعاد</Text>
          
          {shapes[selectedShape].inputs.map((inputLabel, index) => (
            <View key={index} style={styles.inputContainer}>
              <Text style={styles.inputLabel}>{inputLabel}:</Text>
              <TextInput
                style={styles.input}
                value={inputValues[index] || ""}
                onChangeText={(value) => updateInputValue(index, value)}
                placeholder="أدخل القيمة"
                keyboardType="numeric"
                placeholderTextColor="#64748b"
              />
            </View>
          ))}
        </View>

        <View style={styles.outputSection}>
          <Text style={styles.sectionTitle}>النتيجة</Text>
          
          {area ? (
            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>المساحة:</Text>
              <Text style={styles.resultValue}>{area} m²</Text>
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>أدخل جميع الأبعاد لحساب المساحة</Text>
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