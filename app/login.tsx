import React, { useState } from 'react';
import { router } from 'expo-router';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, } from 'react-native';

const Login = ({ navigation }: any) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

const handleLogin = () => {
  router.replace('/(tabs)'); 
};

return (
<SafeAreaView style={styles.container}>
    <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    style={styles.content}>
    <View style={styles.header}>
        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Welcome back !</Text>
    </View>

    <View style={styles.form}>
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

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => router.push('/register')}>
            <Text style={styles.registerLink}>Register</Text>
        </TouchableOpacity>
        </View>
    </View>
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
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFB6C1',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#FF69B4',
  },
  form: {
    width: '100%',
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
  loginButton: {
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
  loginButtonText: {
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
  registerLink: {
    color: '#FFB6C1',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default Login;