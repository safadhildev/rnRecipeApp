import { Image, StyleSheet, Text, View } from 'react-native';
import { placeholderImage } from '../assets/images';

/**
 * A recipe's photo. Without one, shows the placeholder with the title on top.
 *
 * @param {object} props
 * @param {string} props.title recipe title, used as overlay text and a11y label
 * @param {import('react-native').ImageSourcePropType | null} [props.source]
 * @param {import('react-native').StyleProp<import('react-native').ViewStyle>} [props.style]
 */
export default function RecipeImage({ title, source = null, style }) {
  const hasPhoto = source != null;

  return (
    <View
      style={[styles.container, style]}
      accessible
      accessibilityRole="image"
      accessibilityLabel={hasPhoto ? `Photo of ${title}` : title}
    >
      <Image
        source={hasPhoto ? source : placeholderImage}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      {!hasPhoto && (
        <View style={styles.overlay}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    aspectRatio: 4 / 3,
    overflow: 'hidden',
  },
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
});
