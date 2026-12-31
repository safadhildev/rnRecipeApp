import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing } from '../theme';

const MIN_COLUMNS = 2;
const MAX_COLUMNS = 6;
const MIN_CARD_WIDTH = 160;

const useResponsiveColumns = () => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const left = spacing.lg + insets.left;
  const right = spacing.lg + insets.right;
  const gap = spacing.md;
  const contentWidth = width - left - right;
  const numColumns = Math.min(
    MAX_COLUMNS,
    Math.max(
      MIN_COLUMNS,
      Math.floor((contentWidth + gap) / (MIN_CARD_WIDTH + gap)),
    ),
  );
  const cardWidth = Math.floor(
    (contentWidth - gap * (numColumns - 1)) / numColumns,
  );

  return { numColumns, cardWidth, horizontalPadding: { left, right } };
};

export default useResponsiveColumns;
