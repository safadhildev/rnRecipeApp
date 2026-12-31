import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TabBar from '../components/TabBar';
import ProfileScreen from '../screens/ProfileScreen';
import RecipeListScreen from '../screens/RecipeListScreen';
import { colors } from '../theme';
import { ROUTES } from './routes';

const Tab = createBottomTabNavigator();

const renderTabBar = props => <TabBar {...props} />;

const MainTabs = () => {
  return (
    <Tab.Navigator
      initialRouteName={ROUTES.RECIPE_LIST}
      tabBar={renderTabBar}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tab.Screen name={ROUTES.RECIPE_LIST} component={RecipeListScreen} />
      <Tab.Screen name={ROUTES.PROFILE} component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default MainTabs;
