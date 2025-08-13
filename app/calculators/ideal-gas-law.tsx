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

type GasVariable = "P" | "V" | "n" | "T";

interface GasLawInputs {
  P: string; // Pressure (atm)
  V: string; // Volume (L)
  n: string; // Moles (mol)
  T: string; // Temperature (K)
}

const R = 0.0821; // Gas constant L·atm/(mol·K)

export default function IdealGasLaw() {
  const [selectedVariable, setSelectedVariable] = useState<GasVariable>("P");
  const [inputs, setInputs] = useState<GasLawInputs>({
    P: "",
    V: "",
    n: "",
    T: "",
  });
  const [result, setResult] = useState<string>("");

  const variableLabels: { [key in GasVariable]: string } = {
    P: "الضغط (atm)",
    V: "الحجم (L)",
    n: "عدد المولات (mol)",
    T: "درجة الحرارة (K)",
  };

  const calculateResult = () => {
    const P = parseFloat(inputs.P);
    const V = parseFloat(inputs.V);
    const n = parseFloat(inputs.n);
    const T = parseFloat(inputs.T);

    let calculatedValue: number;
    let unit: string;

    switch (selectedVariable) {
      case "P":
        if (isNaN(V) || isNaN(n) || isNaN(T) || V <= 0 || n <= 0 || T <= 0) {
          setResult("");
          return;
        }
        calculatedValue = (n * R * T) / V;
        unit = "atm";
        break;
      case "V":
        if (isNaN(P) || isNaN(n) || isNaN(T) || P <= 0 || n <= 0 || T <= 0) {
          setResult("");
          return;
        }
        calculatedValue = (n * R * T) / P;
        unit = "L";
        break;
      case "n":
        if (isNaN(P) || isNaN(V) || isNaN(T) || P <= 0 || V <= 0 || T <= 0) {
          setResult("");
          return;
        }
        calculatedValue = (P * V) / (R * T);
        unit = "mol";
        break;
      case "T":
        if (isNaN(P) || isNaN(V) || isNaN(n) || P <= 0 || V <= 0 || n <= 0) {
          setResult("");
          return;
        }
        calculatedValue = (P * V) / (n * R);
        unit = "K";
        break;
      default:
        setResult("");
        return;
    }

    setResult(`${calculatedValue.toFixed(4).replace(/\.?0+$/, "")} ${unit}`);
  };

  useEffect(() => {
    calculateResult();
  }, [inputs, selectedVariable]);

  const updateInput = (variable: GasVariable, value: string) => {
    setInputs(prev => ({ ...prev, [variable]: value }));
  };

  const handleInfoPress = () => {
    router.push("/info-modal?title=قانون الغازات المثالية&content=معادلة الغازات المثالية:\\n\\nPV = nRT\\n\\nحيث:\\nP = الضغط (atm)\\nV = الحجم (L)\\nn = عدد المولات (mol)\\nT = درجة الحرارة (K)\\nR = ثابت الغازات = 0.0821 L·atm/(mol·K)\\n\\nيمكن حل المعادلة لأي متغير عند معرفة الثلاثة الأخرى.");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: "قانون الغازات المثالية",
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
              onValueChange={(itemValue: GasVariable) => setSelectedVariable(itemValue)}
              style={styles.picker}
            >
              {Object.entries(variableLabels).map(([key, label]) => (
                <Picker.Item key={key} label={label} value={key} />
              ))}
            </Picker>
          </View>

          <Text style={styles.sectionTitle}>أدخل قيم المتغيرات الأخرى</Text>
          
          {Object.entries(variableLabels).map(([variable, label]) => {
            if (variable === selectedVariable) return null;
            
            return (
              <View key={variable} style={styles.inputContainer}>
                <Text style={styles.inputLabel}>{label}:</Text>
                <TextInput
                  style={styles.input}
                  value={inputs[variable as GasVariable]}
                  onChangeText={(value) => updateInput(variable as GasVariable, value)}
                  placeholder="أدخل القيمة"
                  keyboardType="numeric"
                  placeholderTextColor="#64748b"
                />
              </View>
            );
          })}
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