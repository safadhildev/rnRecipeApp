import AuthForm from '../components/AuthForm';

const LoginScreen = ({ navigation }) => {
  return <AuthForm mode="login" navigation={navigation} />;
};

export default LoginScreen;
