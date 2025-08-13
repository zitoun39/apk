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

export default function MolecularWeightCalculator() {
  const { molecularWeight, setMolecularWeight, calculateMolecularWeight } = useCalculator();
  const [showInfo, setShowInfo] = useState<boolean>(false);

  useEffect(() => {
    calculateMolecularWeight(molecularWeight.formula);
  }, [molecularWeight.formula, calculateMolecularWeight]);

  const handleFormulaChange = (text: string) => {
    setMolecularWeight({ formula: text });
  };

  const handleBackPress = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: "حاسبة الوزن الجزيئي",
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
          <Text style={styles.cardTitle}>إدخال الصيغة الكيميائية</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>الصيغة الكيميائية</Text>
            <TextInput
              style={styles.textInput}
              value={molecularWeight.formula}
              onChangeText={handleFormulaChange}
              placeholder="مثال: H2SO4, CaCO3, C6H12O6"
              placeholderTextColor="#64748b"
              autoCapitalize="characters"
              testID="formula-input"
            />
            <Text style={styles.inputHint}>
              أدخل الصيغة الكيميائية باستخدام رموز العناصر والأرقام
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>النتيجة</Text>
          
          {molecularWeight.error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{molecularWeight.error}</Text>
            </View>
          ) : (
            <View style={styles.resultContainer}>
              <Text style={styles.resultLabel}>الوزن الجزيئي</Text>
              <Text style={styles.resultValue}>
                {molecularWeight.molecularWeight ? `${molecularWeight.molecularWeight} g/mol` : "--"}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>أمثلة شائعة</Text>
          
          <View style={styles.examplesList}>
            <View style={styles.exampleItem}>
              <Text style={styles.exampleFormula}>H2O</Text>
              <Text style={styles.exampleWeight}>18.015 g/mol</Text>
              <Text style={styles.exampleName}>الماء</Text>
            </View>
            
            <View style={styles.exampleItem}>
              <Text style={styles.exampleFormula}>NaCl</Text>
              <Text style={styles.exampleWeight}>58.44 g/mol</Text>
              <Text style={styles.exampleName}>كلوريد الصوديوم</Text>
            </View>
            
            <View style={styles.exampleItem}>
              <Text style={styles.exampleFormula}>CaCO3</Text>
              <Text style={styles.exampleWeight}>100.087 g/mol</Text>
              <Text style={styles.exampleName}>كربونات الكالسيوم</Text>
            </View>
            
            <View style={styles.exampleItem}>
              <Text style={styles.exampleFormula}>H2SO4</Text>
              <Text style={styles.exampleWeight}>98.074 g/mol</Text>
              <Text style={styles.exampleName}>حمض الكبريتيك</Text>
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
              حساب الوزن الجزيئي (الكتلة المولية) للمركبات الكيميائية بناءً على صيغتها الكيميائية.
              {"\n\n"}
              
              <Text style={styles.modalBold}>طريقة الاستخدام:</Text>{"\n"}
              1. أدخل الصيغة الكيميائية للمركب (مثل: H2O, CaCO3, H2SO4){"\n"}
              2. استخدم رموز العناصر الكيميائية الصحيحة{"\n"}
              3. أضف الأرقام بعد رمز العنصر لتحديد عدد الذرات{"\n"}
              4. ستظهر النتيجة تلقائياً بوحدة g/mol
              {"\n\n"}
              
              <Text style={styles.modalBold}>أمثلة:</Text>{"\n"}
              • H2O = (2 × 1.008) + (1 × 15.999) = 18.015 g/mol{"\n"}
              • NaCl = (1 × 22.990) + (1 × 35.45) = 58.44 g/mol{"\n"}
              • CaCO3 = (1 × 40.078) + (1 × 12.011) + (3 × 15.999) = 100.087 g/mol
              {"\n\n"}
              
              <Text style={styles.modalBold}>ملاحظات مهمة:</Text>{"\n"}
              • تأكد من كتابة رموز العناصر بالشكل الصحيح (الحرف الأول كبير){"\n"}
              • الحاسبة تدعم جميع العناصر الكيميائية المعروفة{"\n"}
              • النتيجة تُعطى بدقة ثلاث خانات عشرية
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
    fontFamily: "monospace",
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
  errorContainer: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fef2f2",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#ef4444",
  },
  errorText: {
    fontSize: 16,
    color: "#ef4444",
    fontWeight: "600",
    textAlign: "center",
  },
  examplesList: {
    gap: 12,
  },
  exampleItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#f8fafc",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  exampleFormula: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1e293b",
    fontFamily: "monospace",
    flex: 1,
  },
  exampleWeight: {
    fontSize: 14,
    color: "#0891b2",
    fontWeight: "600",
    fontFamily: "monospace",
    flex: 1,
    textAlign: "center",
  },
  exampleName: {
    fontSize: 14,
    color: "#64748b",
    flex: 1,
    textAlign: "right",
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