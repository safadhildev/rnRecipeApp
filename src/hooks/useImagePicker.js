import { useCallback } from 'react';
import { ActionSheetIOS, Alert, Linking, Platform } from 'react-native';
import { pickImage } from '../services/ImageStorageService';

const chooseSource = () => {
  return new Promise(resolve => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ['Take photo', 'Choose from library', 'Cancel'],
          cancelButtonIndex: 2,
        },
        index => resolve(['camera', 'library'][index] ?? null),
      );
      return;
    }
    Alert.alert(
      'Add photo',
      undefined,
      [
        { text: 'Take photo', onPress: () => resolve('camera') },
        { text: 'Choose from library', onPress: () => resolve('library') },
        { text: 'Cancel', style: 'cancel', onPress: () => resolve(null) },
      ],
      { cancelable: true, onDismiss: () => resolve(null) },
    );
  });
};

const showError = (errorCode, source) => {
  if (errorCode === 'permission' && source === 'camera') {
    Alert.alert(
      'Camera access is off',
      'Allow camera access in Settings to take a photo.',
      [
        { text: 'Not now', style: 'cancel' },
        { text: 'Open Settings', onPress: () => Linking.openSettings() },
      ],
    );
  } else if (errorCode === 'camera_unavailable') {
    Alert.alert('No camera available', 'This device has no camera we can use.');
  }
};

const useImagePicker = () => {
  const choosePhoto = useCallback(async () => {
    const source = await chooseSource();
    if (!source) {
      return null;
    }
    const result = await pickImage(source);
    if (result.errorCode) {
      showError(result.errorCode, source);
    }
    return result.uri ?? null;
  }, []);

  return { choosePhoto };
};

export default useImagePicker;
