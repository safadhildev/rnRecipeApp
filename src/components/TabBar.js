import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ROUTES } from '../navigation/routes';
import {
  colors,
  elevation,
  radius,
  sizes,
  spacing,
  typography,
} from '../theme';
import Icon from './Icon';

const TABS = {
  [ROUTES.RECIPE_LIST]: { icon: 'home', label: 'Recipes' },
  [ROUTES.PROFILE]: { icon: 'user', label: 'Profile' },
};

const TABS_WIDTH = 196;
const GAP_ABOVE_CONTENT = 16;
const SIDE_PADDING = 24;

const useBarBottom = () => {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  if (width > height) {
    return Math.max(insets.bottom, 12);
  }
  return insets.bottom + (Platform.OS === 'ios' ? 6 : 8);
};

export const useTabBarInset = () => {
  return sizes.tabBar + useBarBottom() + GAP_ABOVE_CONTENT;
};

const TabBar = ({ state, navigation }) => {
  const bottom = useBarBottom();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.wrapper,
        {
          bottom,
          left: SIDE_PADDING + insets.left,
          right: SIDE_PADDING + insets.right,
        },
      ]}
      pointerEvents="box-none"
    >
      <View style={styles.bar} accessibilityRole="tablist">
        {state.routes.map((route, index) => {
          const tab = TABS[route.name];
          const focused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: focused }}
              style={[styles.tab, focused && styles.tabActive]}
            >
              <Icon
                name={tab.icon}
                color={focused ? colors.onPrimary : colors.onDarkMuted}
              />
              {focused && (
                <Text
                  style={styles.label}
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.4}
                >
                  {tab.label}
                </Text>
              )}
            </Pressable>
          );
        })}
      </View>
      <Pressable
        onPress={() => navigation.navigate(ROUTES.RECIPE_FORM)}
        accessibilityRole="button"
        accessibilityLabel="Add recipe"
        style={({ pressed }) => [styles.add, pressed && styles.addPressed]}
      >
        <Icon name="plus" color={colors.onPrimary} />
        <Text
          style={styles.label}
          numberOfLines={1}
          maxFontSizeMultiplier={1.4}
        >
          Add
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bar: {
    minWidth: TABS_WIDTH,
    minHeight: sizes.tabBar,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.dark,
    ...elevation.card,
  },
  tab: {
    minWidth: sizes.tabPill,
    minHeight: sizes.tabPill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radius.pill,
  },
  tabActive: {
    paddingLeft: 18,
    paddingRight: 20,
    backgroundColor: colors.primary,
  },
  add: {
    minHeight: sizes.tabBar,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingLeft: 20,
    paddingRight: 24,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    ...elevation.card,
  },
  addPressed: { backgroundColor: colors.primaryPressed },
  label: { ...typography.label, color: colors.onPrimary },
});

export default TabBar;
