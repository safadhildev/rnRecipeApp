import { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  findNodeHandle,
  Keyboard,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AuthLayout from '../components/AuthLayout';
import Button from '../components/Button';
import { showError } from '../components/Toast';
import TextField from '../components/TextField';
import useAuth from '../hooks/useAuth';
import authErrorMessage from '../services/authErrorMessage';
import { validateEmail } from '../services/authValidation';
import { colors, spacing, typography } from '../theme';

const ResetPasswordScreen = ({ navigation, route }) => {
  const { sendPasswordResetEmail } = useAuth();
  const initialEmail = route.params?.email ?? '';
  const [email, setEmail] = useState(initialEmail);
  const [fieldError, setFieldError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sentTo, setSentTo] = useState(null);
  const titleRef = useRef(null);

  useEffect(() => {
    if (!sentTo) {
      return;
    }
    AccessibilityInfo.announceForAccessibility(
      `Check your email. If an account exists for ${sentTo}, we've sent a reset link.`,
    );
    const node = findNodeHandle(titleRef.current);
    if (node) {
      AccessibilityInfo.setAccessibilityFocus(node);
    }
  }, [sentTo]);

  const changeEmail = text => {
    setEmail(text);
    if (fieldError && (fieldError.server || !validateEmail(text))) {
      setFieldError(null);
    }
  };

  const submit = async () => {
    Keyboard.dismiss();
    const trimmed = email.trim();
    const emailError = validateEmail(trimmed);
    setFieldError(emailError ? { message: emailError, server: false } : null);
    if (emailError) {
      return;
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(trimmed);
      setSentTo(trimmed);
    } catch (error) {
      const { field, message, ok } = authErrorMessage(error?.code, 'reset');
      if (ok) {
        setSentTo(trimmed);
      } else if (field) {
        setFieldError({ message, server: true });
      } else {
        showError("Couldn't send reset link", message);
      }
    }
    setLoading(false);
  };

  const goToLogin = () => navigation.goBack();

  if (sentTo) {
    return (
      <AuthLayout>
        <Text ref={titleRef} style={typography.h1} accessibilityRole="header">
          Check your email
        </Text>
        <Text style={styles.subtitle}>
          If an account exists for{' '}
          <Text style={typography.bodyStrong}>{sentTo}</Text>, we've sent a link
          to reset your password.
        </Text>
        <Text style={styles.spam}>
          It can take a few minutes. Check your spam folder too.
        </Text>
        <Button
          variant="dark"
          title="Back to log in"
          onPress={goToLogin}
          style={styles.action}
        />
        <Button
          variant="text"
          title="Use a different email"
          labelColor={colors.text}
          onPress={() => setSentTo(null)}
          style={styles.secondaryLink}
        />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <Text style={typography.h1} accessibilityRole="header">
        Reset your password
      </Text>
      <Text style={styles.subtitle}>
        Enter your account email and we'll send you a link to set a new
        password.
      </Text>

      <View style={styles.field} pointerEvents={loading ? 'none' : 'auto'}>
        <TextField
          label="Email"
          value={email}
          onChangeText={changeEmail}
          placeholder="name@example.com"
          error={fieldError?.message}
          onPrimary
          editable={!loading}
          autoFocus={!initialEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="send"
          onSubmitEditing={submit}
        />
      </View>

      <Button
        variant="dark"
        title="Send reset link"
        loading={loading}
        onPress={submit}
        style={styles.action}
      />

      <View style={styles.footer}>
        <Text style={typography.body}>Remembered it?</Text>
        <Button
          variant="text"
          title="Back to log in"
          labelColor={colors.text}
          onPress={goToLogin}
          disabled={loading}
          style={styles.footerButton}
        />
      </View>
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  subtitle: { ...typography.body, marginTop: spacing.sm },
  spam: { ...typography.body, marginTop: spacing.md },
  field: { marginTop: spacing.xl },
  action: { marginTop: spacing.xl },
  secondaryLink: { marginTop: spacing.sm },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  footerButton: { paddingHorizontal: spacing.sm },
});

export default ResetPasswordScreen;
