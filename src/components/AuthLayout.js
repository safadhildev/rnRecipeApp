import {
  Image,
  KeyboardAvoidingView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { placeholderImage } from '../assets/images';
import { colors, radius, spacing } from '../theme';
import ScreenContainer from './ScreenContainer';

const LANDSCAPE_HEIGHT = 500;
const IMAGE_HEIGHT = 280;

const AuthLayout = ({ children, scrollRef }) => {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const showImage = height >= LANDSCAPE_HEIGHT;

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <ScreenContainer
        scroll
        scrollRef={scrollRef}
        style={styles.screen}
        contentStyle={styles.scrollContent}
      >
        {showImage && (
          <Image
            source={placeholderImage}
            style={styles.image}
            resizeMode="cover"
            accessible={false}
            importantForAccessibility="no"
          />
        )}
        <View
          style={[styles.column, !showImage && { paddingTop: insets.top + 24 }]}
        >
          {children}
        </View>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.primary },
  screen: { backgroundColor: colors.primary },
  scrollContent: { flexGrow: 1, padding: 0 },
  image: {
    width: '100%',
    height: IMAGE_HEIGHT,
    borderBottomLeftRadius: radius.sheet,
    borderBottomRightRadius: radius.sheet,
  },
  column: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    padding: spacing.lg,
  },
});

export default AuthLayout;
