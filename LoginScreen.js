import React, { useState, useContext, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
  Animated,
  Dimensions
} from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { AppContext } from './AppContext';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, FontAwesome } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error, isAuthenticated } = useContext(AppContext);
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true
    }).start();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      navigation.replace('MainApp');
    }
  }, [isAuthenticated]);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Missing Fields', 'Please enter both email and password');
      return;
    }
    login(email, password);
  };

  const handleBiometricAuth = async () => {
    const compatible = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    if (!compatible || !enrolled) {
      Alert.alert('Unavailable', 'Biometric authentication not supported or enrolled');
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Authenticate to Log In',
    });

    if (result.success) {
      login('demo@example.com', 'password'); // Replace with biometric logic or stored credentials
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar style="dark" />
      <Animated.View style={[styles.innerContainer, { opacity: fadeAnim }]}>
        <View style={styles.logoContainer}>
          <Image
            source={require('./assets/under-sea.gif')}
            style={styles.logo}
          />
          <Text style={styles.title}>LogiSync™</Text>
          <Text style={styles.subtitle}>Petroleum & Gas Logistics</Text>
        </View>

        <View style={styles.formContainer}>
          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <TextInput
            style={styles.input}
            placeholder="Email address"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholderTextColor="#999"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholderTextColor="#999"
          />

          <TouchableOpacity
            style={[styles.loginButton, loading && styles.loginButtonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.loginButtonText}>Sign In</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleBiometricAuth} style={styles.bioButton}>
            <Ionicons name="finger-print" size={28} color="#FF6600" />
            <Text style={styles.bioText}>Sign in with Face ID / Touch ID</Text>
          </TouchableOpacity>

          <View style={styles.ssoContainer}>
            <TouchableOpacity style={styles.ssoButton}>
              <FontAwesome name="google" size={20} color="#DB4437" />
              <Text style={styles.ssoText}>Sign in with Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ssoButton}>
              <FontAwesome name="windows" size={20} color="#0078D4" />
              <Text style={styles.ssoText}>Sign in with Microsoft</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.companyText}>A Product of Grimaldi Engineering</Text>
      </Animated.View>

      
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fcfcfc',
    justifyContent: 'center',
  },
  innerContainer: {
    paddingHorizontal: 30,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 150,
    height: 150,
    borderRadius: 20,
    marginBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FF6600',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginTop: 6,
  },
  formContainer: {
    marginTop: 10,
  },
  input: {
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    color: '#333',
  },
  loginButton: {
    backgroundColor: '#FF6600',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 5,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  forgotPassword: {
    marginTop: 18,
    alignItems: 'center',
  },
  forgotPasswordText: {
    color: '#FF6600',
    fontWeight: '500',
  },
  errorText: {
    color: '#D32F2F',
    marginBottom: 10,
    textAlign: 'center',
  },
  bioButton: {
    marginTop: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  bioText: {
    color: '#FF6600',
    fontWeight: '500',
    marginLeft: 10,
  },
  ssoContainer: {
    marginTop: 30,
  },
  ssoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ddd',
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    gap: 10,
  },
  ssoText: {
    marginLeft: 10,
    fontWeight: '500',
    fontSize: 14,
    color: '#444',
  },
  companyText: {
    marginTop: 30,
    fontSize: 14,
    textAlign: 'center',
    color: '#888',
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    width: width,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
});
