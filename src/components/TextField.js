import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, sizes, spacing, typography } from '../theme';

const { lineHeight: bodyLineHeight, ...singleLineText } = typography.body;

export const Input = ({
  error,
  multiline = false,
  minHeight,
  style,
  onFocus,
  onBlur,
  ...rest
}) => {
  const [focused, setFocused] = useState(false);
  return (
    <TextInput
      {...rest}
      multiline={multiline}
      textAlignVertical={multiline ? 'top' : 'center'}
      placeholderTextColor={colors.placeholder}
      onFocus={event => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={event => {
        setFocused(false);
        onBlur?.(event);
      }}
      accessibilityHint={error || rest.accessibilityHint}
      style={[
        styles.input,
        multiline && styles.multiline,
        minHeight != null && { minHeight },
        focused && styles.focused,
        !!error && styles.error,
        style,
      ]}
    />
  );
};

const TextField = ({
  label,
  value,
  onChangeText,
  maxLength,
  error,
  multiline,
  minHeight,
  placeholder,
  testID,
}) => {
  return (
    <View>
      <View style={styles.labelRow}>
        <Text style={typography.label} accessibilityRole="header">
          {label}
        </Text>
        {maxLength != null && (
          <Text
            style={typography.caption}
            accessibilityLabel={`${value.length} of ${maxLength} characters`}
          >
            {value.length}/{maxLength}
          </Text>
        )}
      </View>
      <Input
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        multiline={multiline}
        minHeight={minHeight}
        error={error}
        accessibilityLabel={label}
        testID={testID}
      />
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: spacing.sm,
  },
  input: {
    ...singleLineText,
    minHeight: sizes.input,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: 0,
  },
  multiline: { lineHeight: bodyLineHeight, paddingVertical: 14, minHeight: 96 },
  focused: { borderWidth: 1.5, borderColor: colors.accentText },
  error: { borderWidth: 1.5, borderColor: colors.danger },
  errorText: { ...typography.caption, color: colors.danger, marginTop: 6 },
});

export default TextField;
