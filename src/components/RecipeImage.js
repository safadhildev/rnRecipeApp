import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { placeholderImage } from '../assets/images';

const RecipeImage = ({ title, source = null, showTitle = true, style }) => {
  const [failedUri, setFailedUri] = useState(null);
  const hasPhoto = source != null && source.uri !== failedUri;
  const decorative = !hasPhoto && !showTitle;

  return (
    <View
      style={[styles.container, style]}
      accessible={!decorative}
      importantForAccessibility={decorative ? 'no-hide-descendants' : 'auto'}
      accessibilityRole={decorative ? undefined : 'image'}
      accessibilityLabel={hasPhoto ? `Photo of ${title}` : title}
    >
      <Image
        source={hasPhoto ? source : placeholderImage}
        style={styles.image}
        resizeMode="cover"
        onError={() => setFailedUri(source?.uri ?? null)}
      />
      {!hasPhoto && showTitle && (
        <View style={styles.overlay}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    aspectRatio: 4 / 3,
    overflow: 'hidden',
  },
  image: { width: '100%', height: '100%' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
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

export default RecipeImage;
