import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoadingView from '../components/LoadingView';
import useAuth from '../hooks/useAuth';
import useAuthListener from '../hooks/useAuthListener';
import LoginScreen from '../screens/LoginScreen';
import RecipeDetailScreen from '../screens/RecipeDetailScreen';
import RecipeFormScreen from '../screens/RecipeFormScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ResetPasswordScreen from '../screens/ResetPasswordScreen';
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

const authScreenOptions = {
  headerShown: false,
  contentStyle: { backgroundColor: colors.primary },
};

const loginOptions = { animationTypeForReplace: 'pop' };

const RootNavigator = () => {
  useAuthListener();
  const { status } = useAuth();

  if (status === 'restoring') {
    return <LoadingView />;
  }

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      {status === 'signedIn' ? (
        <Stack.Group>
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
        </Stack.Group>
      ) : (
        <Stack.Group screenOptions={authScreenOptions}>
          <Stack.Screen
            name={ROUTES.LOGIN}
            component={LoginScreen}
            options={loginOptions}
          />
          <Stack.Screen name={ROUTES.REGISTER} component={RegisterScreen} />
          <Stack.Screen
            name={ROUTES.RESET_PASSWORD}
            component={ResetPasswordScreen}
          />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
