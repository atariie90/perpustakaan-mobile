import React, { useState } from 'react';
import { router } from 'expo-router';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, } from 'react-native';

const Register = ({ navigation }: any) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

const handleRegister = () => {
  router.replace('/(tabs)'); 
};

return (
<SafeAreaView style={styles.container}>
    <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    style={styles.content}>
    <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
        <Text style={styles.title}>Register</Text>
        <Text style={styles.subtitle}>Welcome !</Text>
        </View>

        <View style={styles.form}>
        <View style={styles.inputContainer}>
            <Text style={styles.label}>Nama Lengkap</Text>
            <TextInput
            style={styles.input}
            placeholder="Masukkan nama lengkap"
            placeholderTextColor="#FFC0CB"
            value={name}
            onChangeText={setName}
            />
        </View>

        <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
            style={styles.input}
            placeholder="Masukkan email"
            placeholderTextColor="#FFC0CB"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            />
        </View>

        <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <TextInput
            style={styles.input}
            placeholder="Masukkan password"
            placeholderTextColor="#FFC0CB"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            />
        </View>

        <View style={styles.inputContainer}>
            <Text style={styles.label}>Konfirmasi Password</Text>
            <TextInput
            style={styles.input}
            placeholder="Konfirmasi password"
            placeholderTextColor="#FFC0CB"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            />
        </View>

        <TouchableOpacity
            style={styles.registerButton}
            onPress={handleRegister}>
            <Text style={styles.registerButtonText}>Register</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/login')}>
                <Text style={styles.loginLink}>Login</Text>
            </TouchableOpacity>
        </View>
        </View>
    </ScrollView>
    </KeyboardAvoidingView>
</SafeAreaView>
);
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFB6C1',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#FF69B4',
  },
  form: {
    width: '100%',
    paddingBottom: 40,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#FF69B4',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#FFF0F5',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#FF69B4',
    borderWidth: 1,
    borderColor: '#FFB6C1',
  },
  registerButton: {
    backgroundColor: '#FFB6C1',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#FFB6C1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  registerButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    color: '#FF69B4',
    fontSize: 14,
  },
  loginLink: {
    color: '#FFB6C1',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default Register;