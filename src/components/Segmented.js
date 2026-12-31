import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, radius, sizes, typography } from '../theme';

const PADDING = 6;

const Segmented = ({ options, value, onChange }) => {
  const [trackWidth, setTrackWidth] = useState(0);
  const selectedIndex = Math.max(
    0,
    options.findIndex(option => option.key === value),
  );
  const pillWidth = Math.max(0, (trackWidth - PADDING * 2) / options.length);
  const translateX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const toValue = selectedIndex * pillWidth;
    if (trackWidth === 0) {
      translateX.setValue(toValue);
      return undefined;
    }
    const animation = Animated.timing(translateX, {
      toValue,
      duration: 200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [selectedIndex, pillWidth, trackWidth, translateX]);

  return (
    <View
      style={styles.track}
      accessibilityRole="tablist"
      onLayout={event => setTrackWidth(event.nativeEvent.layout.width)}
    >
      <Animated.View
        pointerEvents="none"
        style={[styles.pill, { width: pillWidth, transform: [{ translateX }] }]}
      />
      {options.map(option => {
        const selected = option.key === value;
        return (
          <Pressable
            key={option.key}
            style={styles.option}
            onPress={() => onChange(option.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
          >
            <Text
              style={[
                typography.bodyStrong,
                { color: selected ? colors.onDark : colors.textMuted },
              ]}
              maxFontSizeMultiplier={1.4}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    minHeight: sizes.button,
    padding: PADDING,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSunken,
  },
  pill: {
    position: 'absolute',
    left: PADDING,
    top: PADDING,
    bottom: PADDING,
    borderRadius: radius.sm,
    backgroundColor: colors.dark,
  },
  option: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});

export default Segmented;
