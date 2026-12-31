import { Picker } from '@react-native-picker/picker';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, MIN_TOUCH_SIZE, spacing, typography } from '../theme';

const SHEET_OFFSET = 400;

const PickerSheet = ({ visible, title, options, value, onDone, onCancel }) => {
  const insets = useSafeAreaInsets();
  const [mounted, setMounted] = useState(visible);
  const [draft, setDraft] = useState(value);
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setDraft(value);
      setMounted(true);
      Animated.timing(progress, {
        toValue: 1,
        duration: 250,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(progress, {
        toValue: 0,
        duration: 200,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }).start(({ finished }) => finished && setMounted(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, progress]);

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [SHEET_OFFSET, 0],
  });

  return (
    <Modal
      transparent
      visible={mounted}
      animationType="none"
      supportedOrientations={['portrait', 'landscape']}
      onRequestClose={onCancel}
    >
      <View style={styles.root}>
        <Animated.View style={[styles.scrim, { opacity: progress }]}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={onCancel}
            accessibilityRole="button"
            accessibilityLabel="Cancel"
          />
        </Animated.View>
        <Animated.View
          style={[
            styles.sheet,
            {
              paddingBottom: insets.bottom,
              transform: [{ translateY }],
            },
          ]}
        >
          <View style={styles.toolbar}>
            <Pressable
              onPress={onCancel}
              accessibilityRole="button"
              style={styles.toolbarButton}
            >
              <Text style={[typography.bodyStrong, styles.action]}>Cancel</Text>
            </Pressable>
            <Text style={typography.bodyStrong} accessibilityRole="header">
              {title}
            </Text>
            <Pressable
              onPress={() => onDone(draft)}
              accessibilityRole="button"
              style={[styles.toolbarButton, styles.right]}
            >
              <Text style={[typography.bodyStrong, styles.action]}>Done</Text>
            </Pressable>
          </View>
          <Picker
            selectedValue={draft}
            onValueChange={setDraft}
            itemStyle={styles.item}
            selectionColor={colors.surfaceSunken}
          >
            {options.map(option => (
              <Picker.Item
                key={option.value}
                label={option.label}
                value={option.value}
              />
            ))}
          </Picker>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: colors.scrim },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  toolbar: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  toolbarButton: {
    minWidth: MIN_TOUCH_SIZE,
    minHeight: MIN_TOUCH_SIZE,
    justifyContent: 'center',
  },
  right: { alignItems: 'flex-end' },
  action: { color: colors.accentText },
  item: { fontWeight: '400', fontSize: 20, color: colors.text },
});

export default PickerSheet;
