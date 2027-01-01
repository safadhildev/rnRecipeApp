import Camera from 'iconoir-react-native/dist/regular/Camera';
import CheckCircle from 'iconoir-react-native/dist/regular/CheckCircle';
import EditPencil from 'iconoir-react-native/dist/regular/EditPencil';
import Eye from 'iconoir-react-native/dist/regular/Eye';
import EyeClosed from 'iconoir-react-native/dist/regular/EyeClosed';
import Home from 'iconoir-react-native/dist/regular/Home';
import NavArrowDown from 'iconoir-react-native/dist/regular/NavArrowDown';
import NavArrowLeft from 'iconoir-react-native/dist/regular/NavArrowLeft';
import NavArrowRight from 'iconoir-react-native/dist/regular/NavArrowRight';
import Plus from 'iconoir-react-native/dist/regular/Plus';
import User from 'iconoir-react-native/dist/regular/User';
import WarningCircle from 'iconoir-react-native/dist/regular/WarningCircle';
import Xmark from 'iconoir-react-native/dist/regular/Xmark';
import { colors } from '../theme';

const ICONS = {
  'chevron-left': NavArrowLeft,
  'chevron-right': NavArrowRight,
  'chevron-down': NavArrowDown,
  plus: Plus,
  close: Xmark,
  camera: Camera,
  home: Home,
  user: User,
  edit: EditPencil,
  'check-circle': CheckCircle,
  eye: Eye,
  'eye-closed': EyeClosed,
  warning: WarningCircle,
};

const Icon = ({ name, size = 24, color = colors.text, strokeWidth = 1.8 }) => {
  const Glyph = ICONS[name];
  return (
    <Glyph
      width={size}
      height={size}
      color={color}
      strokeWidth={strokeWidth}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    />
  );
};

export default Icon;
