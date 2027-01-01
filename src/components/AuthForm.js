import { useEffect, useRef } from 'react';
import { Keyboard, StyleSheet, Text, View } from 'react-native';
import useAuthForm from '../hooks/useAuthForm';
import { ROUTES } from '../navigation/routes';
import { colors, spacing, typography } from '../theme';
import AuthLayout from './AuthLayout';
import Button from './Button';
import TextField from './TextField';

const COPY = {
  login: {
    title: 'Welcome back',
    subtitle: 'Log in to open your recipe book.',
    action: 'Log in',
    footerLead: 'New here?',
    footerAction: 'Create an account',
  },
  register: {
    title: 'Create an account',
    subtitle: 'Sign up with your email. Your recipes stay on this device.',
    action: 'Create account',
    footerLead: 'Already have an account?',
    footerAction: 'Log in',
  },
};

const AuthForm = ({ mode, navigation }) => {
  const isLogin = mode === 'login';
  const copy = COPY[mode];
  const passwordRef = useRef(null);
  const scrollRef = useRef(null);
  const passwordFocused = useRef(false);
  const { values, errors, loading, setField, submit } = useAuthForm(mode);

  useEffect(() => {
    const subscription = Keyboard.addListener('keyboardDidShow', () => {
      if (passwordFocused.current) {
        scrollRef.current?.scrollToEnd();
      }
    });
    return () => subscription.remove();
  }, []);

  const openReset = () =>
    navigation.navigate(
      ROUTES.RESET_PASSWORD,
      values.email.trim() ? { email: values.email.trim() } : undefined,
    );

  const switchMode = () => {
    if (isLogin) {
      navigation.navigate(ROUTES.REGISTER);
    } else {
      navigation.goBack();
    }
  };

  return (
    <AuthLayout scrollRef={scrollRef}>
      <Text style={typography.h1} accessibilityRole="header">
        {copy.title}
      </Text>
      <Text style={styles.subtitle}>{copy.subtitle}</Text>

      <View style={styles.emailField} pointerEvents={loading ? 'none' : 'auto'}>
        <TextField
          label="Email"
          value={values.email}
          onChangeText={text => setField('email', text)}
          placeholder="name@example.com"
          error={errors.email}
          onPrimary
          editable={!loading}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="username"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => passwordRef.current?.focus()}
        />
      </View>

      <View
        style={styles.passwordField}
        pointerEvents={loading ? 'none' : 'auto'}
      >
        <TextField
          ref={passwordRef}
          label="Password"
          value={values.password}
          onChangeText={text => setField('password', text)}
          error={errors.password}
          helper={isLogin ? undefined : 'At least 6 characters'}
          onPrimary
          secureToggle
          editable={!loading}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete={isLogin ? 'current-password' : 'new-password'}
          textContentType={isLogin ? 'password' : 'newPassword'}
          passwordRules={isLogin ? undefined : 'minlength: 6;'}
          returnKeyType="go"
          onFocus={() => {
            passwordFocused.current = true;
            setTimeout(() => scrollRef.current?.scrollToEnd(), 300);
          }}
          onBlur={() => {
            passwordFocused.current = false;
          }}
          onSubmitEditing={submit}
        />
      </View>

      {isLogin && (
        <Button
          variant="text"
          title="Forgot password?"
          labelColor={colors.text}
          accessibilityHint="Opens reset password"
          onPress={openReset}
          disabled={loading}
          style={styles.forgot}
        />
      )}

      <Button
        variant="dark"
        title={copy.action}
        loading={loading}
        onPress={submit}
        style={isLogin ? styles.actionAfterLink : styles.actionDefault}
      />

      <View style={styles.footer}>
        <Text style={typography.body}>{copy.footerLead}</Text>
        <Button
          variant="text"
          title={copy.footerAction}
          labelColor={colors.text}
          onPress={switchMode}
          disabled={loading}
          style={styles.footerButton}
        />
      </View>
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  subtitle: { ...typography.body, marginTop: spacing.sm },
  emailField: { marginTop: spacing.xl },
  passwordField: { marginTop: spacing.lg },
  forgot: { alignSelf: 'flex-end', marginTop: 4, marginRight: -spacing.md },
  actionDefault: { marginTop: spacing.xl },
  actionAfterLink: { marginTop: spacing.md },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  footerButton: { paddingHorizontal: spacing.sm },
});

export default AuthForm;
