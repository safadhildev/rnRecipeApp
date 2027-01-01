import { useEffect } from 'react';
import {
  AccessibilityInfo,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { colors, elevation, radius, spacing, typography } from '../theme';
import Icon from './Icon';

const SUCCESS_MS = 3000;
const ERROR_MS = 5000;
const SCREEN_READER_MS = 8000;

const ToastCard = ({ variant, text1, text2 }) => {
  const success = variant === 'success';

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(`${text1}. ${text2}`);
  }, [text1, text2]);

  return (
    <View style={styles.wrapper}>
      <Pressable
        onPress={() => Toast.hide()}
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
        style={[styles.card, success ? styles.success : styles.error]}
      >
        <Icon
          name={success ? 'check-circle' : 'warning'}
          size={24}
          color={success ? colors.primary : colors.danger}
        />
        <View style={styles.texts}>
          <Text
            style={[
              typography.bodyStrong,
              { color: success ? colors.onDark : colors.text },
            ]}
            numberOfLines={2}
          >
            {text1}
          </Text>
          <Text
            style={[
              typography.body,
              { color: success ? colors.onDarkMuted : colors.text },
            ]}
            numberOfLines={2}
          >
            {text2}
          </Text>
        </View>
      </Pressable>
    </View>
  );
};

export const toastConfig = {
  success: ({ text1, text2 }) => (
    <ToastCard variant="success" text1={text1} text2={text2} />
  ),
  error: ({ text1, text2 }) => (
    <ToastCard variant="error" text1={text1} text2={text2} />
  ),
};

const show = async (type, title, message, baseMs) => {
  const screenReader = await AccessibilityInfo.isScreenReaderEnabled();
  Toast.show({
    type,
    text1: title,
    text2: message,
    visibilityTime: screenReader ? SCREEN_READER_MS : baseMs,
  });
};

export const showSuccess = (title, message) =>
  show('success', title, message, SUCCESS_MS);

export const showError = (title, message) =>
  show('error', title, message, ERROR_MS);

const ToastHost = () => {
  const insets = useSafeAreaInsets();
  return (
    <Toast
      config={toastConfig}
      position="top"
      topOffset={insets.top + spacing.sm}
    />
  );
};

const styles = StyleSheet.create({
  wrapper: { width: '100%', paddingHorizontal: spacing.md },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.smd,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    ...elevation.card,
  },
  success: { backgroundColor: colors.dark },
  error: {
    backgroundColor: colors.dangerSoft,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  texts: { flex: 1 },
});

export default ToastHost;
