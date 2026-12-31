import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RecipeDetailScreen from '../screens/RecipeDetailScreen';
import RecipeFormScreen from '../screens/RecipeFormScreen';
import { colors, typography } from '../theme';
import MainTabs from './MainTabs';
import { ROUTES } from './routes';

const Stack = createNativeStackNavigator();

const { fontWeight, fontSize } = typography.navTitle;
const screenOptions = {
  headerTitleAlign: 'center',
  headerTitleStyle: { fontWeight, fontSize, color: colors.text },
  headerTintColor: colors.text,
  headerBackButtonDisplayMode: 'minimal',
  headerShadowVisible: false,
  headerStyle: { backgroundColor: colors.background },
  contentStyle: { backgroundColor: colors.background },
};

const recipeFormOptions = ({ route }) => ({
  title: route.params?.recipeId ? 'Edit Recipe' : 'New Recipe',
});

const RootNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.TABS}
      screenOptions={screenOptions}
    >
      <Stack.Screen
        name={ROUTES.TABS}
        component={MainTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ROUTES.RECIPE_DETAIL}
        component={RecipeDetailScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ROUTES.RECIPE_FORM}
        component={RecipeFormScreen}
        options={recipeFormOptions}
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;
