import { forwardRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, sizes, spacing, typography } from '../theme';
import IconButton from './IconButton';

const { lineHeight: bodyLineHeight, ...singleLineText } = typography.body;

export const Input = forwardRef(
  (
    { error, multiline = false, minHeight, style, onFocus, onBlur, ...rest },
    ref,
  ) => {
    const [focused, setFocused] = useState(false);
    return (
      <TextInput
        {...rest}
        ref={ref}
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
  },
);

const TextField = forwardRef(
  (
    {
      label,
      value,
      maxLength,
      error,
      multiline,
      minHeight,
      helper,
      secureToggle = false,
      onPrimary = false,
      ...rest
    },
    ref,
  ) => {
    const [hidden, setHidden] = useState(true);
    const editable = rest.editable !== false;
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
        <View>
          <Input
            {...rest}
            ref={ref}
            value={value}
            multiline={multiline}
            minHeight={minHeight}
            error={error}
            secureTextEntry={secureToggle ? hidden : rest.secureTextEntry}
            accessibilityLabel={label}
            accessibilityHint={error ? undefined : helper}
            style={secureToggle && styles.secureInput}
          />
          {secureToggle && (
            <IconButton
              icon={hidden ? 'eye' : 'eye-closed'}
              accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
              onPress={
                editable ? () => setHidden(current => !current) : undefined
              }
              style={styles.toggle}
            />
          )}
        </View>
        {!!error && (
          <Text
            style={[
              styles.errorText,
              onPrimary && { color: colors.dangerOnPrimary },
            ]}
          >
            {error}
          </Text>
        )}
        {!error && !!helper && (
          <Text
            style={[styles.helperText, onPrimary && { color: colors.text }]}
          >
            {helper}
          </Text>
        )}
      </View>
    );
  },
);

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
  secureInput: { paddingRight: 52 },
  toggle: { position: 'absolute', right: 4, top: 4 },
  helperText: { ...typography.caption, marginTop: 6 },
  errorText: { ...typography.caption, color: colors.danger, marginTop: 6 },
});

export default TextField;
