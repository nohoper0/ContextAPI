import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

const LoginScreen = () => {

  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Sign In</Text>

      {/* Email */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      {/* Password */}
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* Sign In */}
      <TouchableOpacity
        style={styles.signInBtn}
        onPress={() => login()}
      >
        <Text style={styles.btnText}>Sign In</Text>
      </TouchableOpacity>


      {/* Divider */}
      <Text style={styles.orText}>Or login with</Text>


      {/* Google */}
      <TouchableOpacity style={styles.socialBtn}>
        <Ionicons name="logo-google" size={20} color="white" />
        <Text style={styles.socialText}>Continue with Google</Text>
      </TouchableOpacity>

      {/* Facebook */}
      <TouchableOpacity style={[styles.socialBtn, { backgroundColor: '#1877F2' }]}>
        <Ionicons name="logo-facebook" size={20} color="white" />
        <Text style={styles.socialText}>Continue with Facebook</Text>
      </TouchableOpacity>

    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15
  },

  signInBtn: {
    backgroundColor: '#FFA500',
    padding: 15,
    borderRadius: 8
  },

  btnText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold'
  },

  orText: {
    textAlign: 'center',
    marginVertical: 20,
    color: 'gray'
  },

  socialBtn: {
    flexDirection: 'row',
    backgroundColor: '#DB4437',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10
  },

  socialText: {
    color: 'white',
    marginLeft: 10,
    fontWeight: 'bold'
  }

});