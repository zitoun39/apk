import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Modal,
} from "react-native";
import { Stack, router } from "expo-router";
import { Info, ArrowLeft } from "lucide-react-native";
import { useCalculator } from "@/contexts/CalculatorContext";

export default function OsmoticPressureCalculator() {
  const { osmoticPressure, setOsmoticPressure, calculateOsmoticPressure } = useCalculator();
  const [showInfo, setShowInfo] = useState<boolean>(false);

  useEffect(() => {
    calculateOsmoticPressure(
      osmoticPressure.molarity,
      osmoticPressure.temperature,
      osmoticPressure.vantHoffFactor
    );
  }, [
    osmoticPressure.molarity,
    osmoticPressure.temperature,
    osmoticPressure.vantHoffFactor,
    calculateOsmoticPressure,
  ]);

  const handleMolarityChange = (text: string) => {
    setOsmoticPressure({ molarity: text });
  };

  const handleTemperatureChange = (text: string) => {
    setOsmoticPressure({ temperature: text });
  };

  const handleVantHoffFactorChange = (text: string) => {
    setOsmoticPressure({ vantHoffFactor: text });
  };

  const handleBackPress = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: "حاسبة الضغط الأسموزي",
          headerStyle: { backgroundColor: "#1e40af" },
          headerTintColor: "#ffffff",
          headerTitleStyle: { fontWeight: "bold" },
          headerLeft: () => (
            <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
              <ArrowLeft color="#ffffff" size={24} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity onPress={() => setShowInfo(true)} style={styles.infoButton}>
              <Info color="#ffffff" size={24} />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>إدخال البيانات</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>التركيز المولي (M)</Text>
            <TextInput
              style={styles.textInput}
              value={osmoticPressure.molarity}
              onChangeText={handleMolarityChange}
              placeholder="أدخل التركيز المولي"
              placeholderTextColor="#64748b"
              keyboardType="numeric"
              testID="molarity-input"
            />
            <Text style={styles.inputUnit}>mol/L</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>درجة الحرارة (°C)</Text>
            <TextInput
              style={styles.textInput}
              value={osmoticPressure.temperature}
              onChangeText={handleTemperatureChange}
              placeholder="أدخل درجة الحرارة"
              placeholderTextColor="#64748b"
              keyboardType="numeric"
              testID="temperature-input"
            />
            <Text style={styles.inputUnit}>°C</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>معامل فانت هوف (i)</Text>
            <TextInput
              style={styles.textInput}
              value={osmoticPressure.vantHoffFactor}
              onChangeText={handleVantHoffFactorChange}
              placeholder="أدخل معامل فانت هوف"
              placeholderTextColor="#64748b"
              keyboardType="numeric"
              testID="vanthoff-input"
            />
            <Text style={styles.inputHint}>
              للمواد غير المتأينة: i = 1، للأملاح البسيطة: i = 2-3
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>النتيجة</Text>
          
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>الضغط الأسموزي</Text>
            <Text style={styles.resultValue}>
              {osmoticPressure.osmoticPressure ? `${osmoticPressure.osmoticPressure} atm` : "--"}
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>أمثلة شائعة</Text>
          
          <View style={styles.examplesList}>
            <View style={styles.exampleItem}>
              <Text style={styles.exampleTitle}>محلول NaCl (0.5 M) عند 25°C</Text>
              <Text style={styles.exampleDetails}>
                M = 0.5, T = 25°C, i = 2
              </Text>
              <Text style={styles.exampleResult}>Π ≈ 24.48 atm</Text>
            </View>
            
            <View style={styles.exampleItem}>
              <Text style={styles.exampleTitle}>محلول السكروز (1 M) عند 20°C</Text>
              <Text style={styles.exampleDetails}>
                M = 1.0, T = 20°C, i = 1
              </Text>
              <Text style={styles.exampleResult}>Π ≈ 24.07 atm</Text>
            </View>
            
            <View style={styles.exampleItem}>
              <Text style={styles.exampleTitle}>محلول CaCl₂ (0.3 M) عند 30°C</Text>
              <Text style={styles.exampleDetails}>
                M = 0.3, T = 30°C, i = 3
              </Text>
              <Text style={styles.exampleResult}>Π ≈ 22.36 atm</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>معاملات فانت هوف الشائعة</Text>
          
          <View style={styles.factorsList}>
            <View style={styles.factorItem}>
              <Text style={styles.factorCompound}>المواد غير المتأينة (السكروز، الجلوكوز)</Text>
              <Text style={styles.factorValue}>i = 1</Text>
            </View>
            
            <View style={styles.factorItem}>
              <Text style={styles.factorCompound}>NaCl, KCl, MgSO₄</Text>
              <Text style={styles.factorValue}>i = 2</Text>
            </View>
            
            <View style={styles.factorItem}>
              <Text style={styles.factorCompound}>CaCl₂, Na₂SO₄</Text>
              <Text style={styles.factorValue}>i = 3</Text>
            </View>
            
            <View style={styles.factorItem}>
              <Text style={styles.factorCompound}>AlCl₃, Na₃PO₄</Text>
              <Text style={styles.factorValue}>i = 4</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={showInfo}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowInfo(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>معلومات حول الحاسبة</Text>
            <TouchableOpacity onPress={() => setShowInfo(false)} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>إغلاق</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.modalContent}>
            <Text style={styles.modalText}>
              <Text style={styles.modalBold}>الغرض:</Text>{"\n"}
              حساب الضغط الأسموزي للمحاليل باستخدام معادلة فانت هوف، وهو أمر ضروري لعمليات التناضح العكسي (RO) ومعالجة المياه.
              {"\n\n"}
              
              <Text style={styles.modalBold}>المعادلة المستخدمة:</Text>{"\n"}
              Π = i × M × R × T
              {"\n\n"}
              
              حيث:{"\n"}
              • Π = الضغط الأسموزي (atm){"\n"}
              • i = معامل فانت هوف{"\n"}
              • M = التركيز المولي (mol/L){"\n"}
              • R = ثابت الغازات المثالية (0.0821 L·atm/(mol·K)){"\n"}
              • T = درجة الحرارة بالكلفن (K = °C + 273.15)
              {"\n\n"}
              
              <Text style={styles.modalBold}>معامل فانت هوف (i):</Text>{"\n"}
              يمثل عدد الجسيمات التي ينتجها المركب عند الذوبان:{"\n"}
              • المواد غير المتأينة: i = 1{"\n"}
              • الأملاح الثنائية (NaCl): i = 2{"\n"}
              • الأملاح الثلاثية (CaCl₂): i = 3{"\n"}
              • الأملاح الرباعية (AlCl₃): i = 4
              {"\n\n"}
              
              <Text style={styles.modalBold}>التطبيقات:</Text>{"\n"}
              • تصميم أنظمة التناضح العكسي{"\n"}
              • حساب ضغط التشغيل المطلوب{"\n"}
              • تقدير كفاءة الأغشية{"\n"}
              • معالجة مياه البحر والمياه المالحة
              {"\n\n"}
              
              <Text style={styles.modalBold}>مثال:</Text>{"\n"}
              لمحلول NaCl بتركيز 0.5 M عند 25°C:{"\n"}
              Π = 2 × 0.5 × 0.0821 × (25 + 273.15) = 24.48 atm
            </Text>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  backButton: {
    padding: 8,
    marginLeft: 8,
  },
  infoButton: {
    padding: 8,
    marginRight: 8,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  card: {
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
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 16,
    textAlign: "right",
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
    borderWidth: 2,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: "#1f2937",
    backgroundColor: "#ffffff",
    textAlign: "center",
  },
  inputUnit: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 4,
    textAlign: "center",
    fontWeight: "600",
  },
  inputHint: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
    textAlign: "right",
    lineHeight: 16,
  },
  resultContainer: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f0f9ff",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#0891b2",
  },
  resultLabel: {
    fontSize: 14,
    color: "#0891b2",
    marginBottom: 8,
    fontWeight: "600",
  },
  resultValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0891b2",
    fontFamily: "monospace",
  },
  examplesList: {
    gap: 12,
  },
  exampleItem: {
    padding: 16,
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 4,
    textAlign: "right",
  },
  exampleDetails: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 8,
    textAlign: "right",
    fontFamily: "monospace",
  },
  exampleResult: {
    fontSize: 16,
    color: "#0891b2",
    fontWeight: "600",
    textAlign: "right",
    fontFamily: "monospace",
  },
  factorsList: {
    gap: 8,
  },
  factorItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#f8fafc",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  factorCompound: {
    fontSize: 14,
    color: "#1e293b",
    flex: 1,
    textAlign: "right",
  },
  factorValue: {
    fontSize: 14,
    color: "#0891b2",
    fontWeight: "600",
    fontFamily: "monospace",
    marginLeft: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e293b",
  },
  closeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#1e40af",
    borderRadius: 8,
  },
  closeButtonText: {
    color: "#ffffff",
    fontWeight: "600",
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  modalText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#374151",
    textAlign: "right",
  },
  modalBold: {
    fontWeight: "bold",
    color: "#1e293b",
  },
});