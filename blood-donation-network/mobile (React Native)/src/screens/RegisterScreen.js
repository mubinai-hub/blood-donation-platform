import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';

const RegisterScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    bloodGroup: '',
    district: '',
    upazila: ''
  });

  const bloodGroups = [
    { label: 'A+', value: 'A+' },
    { label: 'A-', value: 'A-' },
    { label: 'B+', value: 'B+' },
    { label: 'B-', value: 'B-' },
    { label: 'AB+', value: 'AB+' },
    { label: 'AB-', value: 'AB-' },
    { label: 'O+', value: 'O+' },
    { label: 'O-', value: 'O-' },
  ];

  const districts = [
    { label: 'ঢাকা', value: 'Dhaka' },
    { label: 'চট্টগ্রাম', value: 'Chittagong' },
    { label: 'সিলেট', value: 'Sylhet' },
    { label: 'খুলনা', value: 'Khulna' },
    { label: 'রাজশাহী', value: 'Rajshahi' },
    { label: 'বরিশাল', value: 'Barishal' },
  ];

  const handleSubmit = async () => {
    // Validation
    if (!formData.name || !formData.phone || !formData.bloodGroup || !formData.district) {
      Alert.alert('ত্রুটি', 'দয়া করে সব তথ্য পূরণ করুন');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/donors/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        Alert.alert(
          'সফল',
          'রেজিস্ট্রেশন সফল হয়েছে! আপনাকে ধন্যবাদ',
          [{ text: 'ঠিক আছে', onPress: () => navigation.goBack() }]
        );
      }
    } catch (error) {
      Alert.alert('ত্রুটি', 'রেজিস্ট্রেশন ব্যর্থ হয়েছে');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>পুরো নাম *</Text>
        <TextInput
          style={styles.input}
          value={formData.name}
          onChangeText={(text) => setFormData({ ...formData, name: text })}
          placeholder="আপনার পুরো নাম লিখুন"
        />

        <Text style={styles.label}>মোবাইল নম্বর *</Text>
        <TextInput
          style={styles.input}
          value={formData.phone}
          onChangeText={(text) => setFormData({ ...formData, phone: text })}
          placeholder="০১XXXXXXXXX"
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>রক্তের গ্রুপ *</Text>
        <View style={styles.pickerContainer}>
          <RNPickerSelect
            onValueChange={(value) => setFormData({ ...formData, bloodGroup: value })}
            items={bloodGroups}
            placeholder={{ label: 'রক্তের গ্রুপ নির্বাচন করুন', value: null }}
            style={pickerSelectStyles}
          />
        </View>

        <Text style={styles.label}>জেলা *</Text>
        <View style={styles.pickerContainer}>
          <RNPickerSelect
            onValueChange={(value) => setFormData({ ...formData, district: value })}
            items={districts}
            placeholder={{ label: 'জেলা নির্বাচন করুন', value: null }}
            style={pickerSelectStyles}
          />
        </View>

        <Text style={styles.label}>উপজেলা/থানা</Text>
        <TextInput
          style={styles.input}
          value={formData.upazila}
          onChangeText={(text) => setFormData({ ...formData, upazila: text })}
          placeholder="উপজেলা বা থানা"
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>রেজিস্টার করুন</Text>
        </TouchableOpacity>

        <Text style={styles.note}>
          * আপনার তথ্য শুধুমাত্র রক্ত প্রয়োজনীদের সাথে শেয়ার করা হবে
        </Text>
      </View>
    </ScrollView>
  );
};

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    color: 'black',
    paddingRight: 30,
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    color: 'black',
    paddingRight: 30,
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 16,
  },
  submitButton: {
    backgroundColor: '#dc3545',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  note: {
    marginTop: 16,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default RegisterScreen;