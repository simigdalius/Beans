import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

export default function App() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!identifier.trim() || !password.trim()) {
      Alert.alert('Σχεδόν έτοιμο!', 'Συμπλήρωσε το email/όνομα χρήστη και τον κωδικό σου.');
      return;
    }
    Alert.alert('Καλώς ήρθες στο Beans! ☕', `Συνδέθηκες ως ${identifier.trim()}`);
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Ξέχασες τον κωδικό;',
      'Θα σου στείλουμε σύνδεσμο επαναφοράς μόλις συνδέσουμε το backend.'
    );
  };

  const handleRegister = () => {
    Alert.alert(
      'Δημιουργία λογαριασμού ✨',
      'Εγγραφή στο Beans — έτοιμοι για τις καθημερινές στιγμές της παρέας!'
    );
  };

  return (
    <View style={styles.screen}>
      {/* Fun διακοσμητική ταπετσαρία φόντου */}
      <View style={styles.wallpaperLayer} pointerEvents="none">
        <View style={[styles.blob, styles.blobTopLeft]} />
        <View style={[styles.blob, styles.blobTopRight]} />
        <View style={[styles.blob, styles.blobBottomLeft]} />
        <View style={[styles.blob, styles.blobBottomRight]} />

        <Text style={[styles.sticker, styles.sticker1]}>☕</Text>
        <Text style={[styles.sticker, styles.sticker2]}>✨</Text>
        <Text style={[styles.sticker, styles.sticker3]}>📸</Text>
        <Text style={[styles.sticker, styles.sticker4]}>🤎</Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flexOne}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>BEREAL FOR YOUR CREW</Text>
            </View>

            <Text style={styles.title}>☕ Beans</Text>
            

            <TextInput
              style={styles.input}
              placeholder="Email ή Όνομα Χρήστη"
              placeholderTextColor="#c7a79b"
              value={identifier} 
              <TextInput
                style={styles.passwordInput}
                placeholder="Κωδικός πρόσβασης"
                placeholderTextColor="#c7a79b"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword((prev) => !prev)}
                activeOpacity={0.75}
                accessibilityLabel="Εμφάνιση ή απόκρυψη κωδικού"
              >
                <Text style={styles.eyeText}>{showPassword ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.forgotButton}
              onPress={handleForgotPassword}
              activeOpacity={0.75}
            >
              <Text style={styles.forgotText}>Ξέχασα τον κωδικό</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleLogin}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryButtonText}>Σύνδεση</Text>
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>ή</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity
              style={styles.registerButton}
              onPress={handleRegister}
              activeOpacity={0.85}
            >
              <Text style={styles.registerButtonText}>
                Δημιουργία λογαριασμού • Εγγραφή
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const roundedFont = Platform.select({
  ios: 'System',
  android: 'sans-serif-rounded',
  default: 'Fredoka, "Trebuchet MS", "Comic Sans MS", sans-serif',
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#26170f', // Σκούρο καφέ φόντο
  },
  flexOne: {
    flex: 1,
  },
  wallpaperLayer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
  },
  blobTopLeft: {
    width: 240,
    height: 240,
    top: -60,
    left: -70,
    backgroundColor: 'rgba(201, 123, 99, 0.24)', // Σάπιο μήλο απαλό
  },
  blobTopRight: {
    width: 190,
    height: 190,
    top: 70,
    right: -65,
    backgroundColor: 'rgba(122, 74, 50, 0.35)', // Ζεστό καφέ
  },
  blobBottomLeft: {
    width: 220,
    height: 220,
    bottom: -55,
    left: -55,
    backgroundColor: 'rgba(138, 83, 56, 0.32)',
  },
  blobBottomRight: {
    width: 260,
    height: 260,
    bottom: -85,
    right: -80,
    backgroundColor: 'rgba(217, 138, 114, 0.22)', // Σάπιο μήλο
  },
  sticker: {
    position: 'absolute',
    fontSize: 26,
    opacity: 0.22,
  },
  sticker1: {
    top: 85,
    left: 34,
    transform: [{ rotate: '-14deg' }],
  },
  sticker2: {
    top: 145,
    right: 36,
    transform: [{ rotate: '16deg' }],
  },
  sticker3: {
    bottom: 120,
    left: 28,
    transform: [{ rotate: '-10deg' }],
  },
  sticker4: {
    bottom: 70,
    right: 34,
    transform: [{ rotate: '12deg' }],
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: 'rgba(58, 35, 24, 0.92)', // Καφέ κάρτα
    borderRadius: 28,
    padding: 24,
    borderWidth: 1.5,
    borderColor: '#c97b63', // Περίγραμμα σάπιο μήλο
  },
  badge: {
    alignSelf: 'center',
    backgroundColor: 'rgba(201, 123, 99, 0.22)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: 'rgba(229, 152, 128, 0.45)',
  },
  badgeText: {
    color: '#f2b8a6',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    fontFamily: roundedFont,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#fae8e0',
    textAlign: 'center',
    letterSpacing: 0.6,
    marginBottom: 6,
    fontFamily: roundedFont,
  },
  subtitle: {
    fontSize: 16,
    color: '#e5b9aa',
    textAlign: 'center',
    letterSpacing: 0.3,
    marginBottom: 24,
    fontFamily: roundedFont,
  },
  input: {
    width: '100%',
    height: 52,
    backgroundColor: '#26170f',
    borderRadius: 18,
    paddingHorizontal: 16,
    color: '#fff3ee',
    fontSize: 16,
    letterSpacing: 0.3,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#6e4734',
    fontFamily: roundedFont,
  },
  passwordWrapper: {
    width: '100%',
    height: 52,
    backgroundColor: '#26170f',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 8,
    borderWidth: 1,
    borderColor: '#6e4734',
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    color: '#fff3ee',
    fontSize: 16,
    letterSpacing: 0.3,
    fontFamily: roundedFont,
  },
  eyeButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(201, 123, 99, 0.18)',
  },
  eyeText: {
    fontSize: 18,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginTop: 10,
    marginBottom: 18,
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  forgotText: {
    color: '#e59880',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
    fontFamily: roundedFont,
  },
  primaryButton: {
    width: '100%',
    height: 54,
    backgroundColor: '#c97b63', // Σάπιο μήλο
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 3,
    borderBottomColor: '#8f4f3b',
  },
  primaryButtonText: {
    color: '#24140c', // Σκούρο καφέ γράμμα
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
    fontFamily: roundedFont,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#6e4734',
  },
  dividerText: {
    marginHorizontal: 12,
    color: '#cfa89a',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: roundedFont,
  },
  registerButton: {
    width: '100%',
    height: 52,
    backgroundColor: '#4c3022', // Ζεστό καφέ
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#c97b63', // Σάπιο μήλο περίγραμμα
    paddingHorizontal: 12,
  },
  registerButtonText: {
    color: '#fae8e0',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
    textAlign: 'center',
    fontFamily: roundedFont,
  },
});