import { Picker } from '@react-native-picker/picker';
import { useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, sizes, spacing, typography } from '../theme';
import Icon from './Icon';
import PickerSheet from './PickerSheet';

const ALL_VALUE = '';
const PLACEHOLDER_VALUE = '';

const TypeSelect = ({
  variant = 'pill',
  types,
  value,
  onChange,
  error = false,
}) => {
  const isPill = variant === 'pill';
  const pickerRef = useRef(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [size, setSize] = useState(null);

  const selected = types.find(type => type.id === value);
  const emptyLabel = isPill ? 'All types' : 'Select a type';
  const label = selected ? selected.name : emptyLabel;
  const pickerValue = selected ? selected.id : ALL_VALUE;
  const options = [
    { label: emptyLabel, value: isPill ? ALL_VALUE : PLACEHOLDER_VALUE },
    ...types.map(type => ({ label: type.name, value: type.id })),
  ];
  const commit = next => onChange(next === ALL_VALUE ? null : next);

  const open = () => {
    if (Platform.OS === 'ios') {
      setSheetOpen(true);
    } else {
      pickerRef.current?.focus();
    }
  };

  const activePill = isPill && selected;
  const textColor = activePill ? colors.onPrimary : colors.text;

  return (
    <View>
      <Pressable
        onPress={open}
        onLayout={event => setSize(event.nativeEvent.layout)}
        accessibilityRole="button"
        accessibilityLabel={
          isPill
            ? `Recipe type filter, ${label}`
            : `Recipe type, ${selected ? selected.name : 'not selected'}`
        }
        accessibilityHint="Opens type picker"
        hitSlop={isPill ? 4 : undefined}
        style={[
          isPill ? styles.pill : styles.field,
          activePill && styles.pillActive,
          !isPill && error && styles.fieldError,
        ]}
      >
        <Text
          style={[
            isPill ? typography.label : typography.body,
            { color: isPill || selected ? textColor : colors.placeholder },
            !isPill && styles.fieldText,
          ]}
          maxFontSizeMultiplier={isPill ? 1.4 : undefined}
          numberOfLines={1}
        >
          {label}
        </Text>
        <Icon
          name="chevron-down"
          size={isPill ? 18 : 24}
          color={isPill ? textColor : colors.textMuted}
        />
      </Pressable>
      {Platform.OS === 'android' && size && (
        <View
          style={[
            styles.hiddenPicker,
            { width: size.width, height: size.height },
          ]}
          pointerEvents="none"
          importantForAccessibility="no-hide-descendants"
        >
          <Picker
            ref={pickerRef}
            selectedValue={pickerValue}
            onValueChange={commit}
            mode={isPill ? 'dropdown' : 'dialog'}
            prompt="Recipe type"
            style={{ width: size.width, height: size.height }}
          >
            {options.map((option, index) => (
              <Picker.Item
                key={option.value || 'empty'}
                label={option.label}
                value={option.value}
                enabled={isPill || index > 0}
              />
            ))}
          </Picker>
        </View>
      )}
      {Platform.OS === 'ios' && (
        <PickerSheet
          visible={sheetOpen}
          title="Recipe type"
          options={options}
          value={pickerValue}
          onCancel={() => setSheetOpen(false)}
          onDone={next => {
            setSheetOpen(false);
            commit(next);
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  pill: {
    minHeight: sizes.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceSunken,
  },
  pillActive: { backgroundColor: colors.primary },
  field: {
    minHeight: sizes.input,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.surface,
  },
  fieldError: { borderWidth: 1.5, borderColor: colors.danger },
  fieldText: { flex: 1 },
  hiddenPicker: { position: 'absolute', top: 0, left: 0, opacity: 0 },
});

export default TypeSelect;
