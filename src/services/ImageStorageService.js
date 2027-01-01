import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import {
  copyFile,
  DocumentDirectoryPath,
  exists,
  mkdir,
  unlink,
} from '@dr.pogodin/react-native-fs';
import { recipeImages } from '../assets/images';

const IMAGE_DIR = `${DocumentDirectoryPath}/recipe-images`;
const PICK_OPTIONS = {
  mediaType: 'photo',
  maxWidth: 1280,
  quality: 0.8,
  selectionLimit: 1,
};

const stripScheme = uri => uri.replace(/^file:\/\//, '');

export const pickImage = async source => {
  const launch = source === 'camera' ? launchCamera : launchImageLibrary;
  let result;
  try {
    result = await launch(PICK_OPTIONS);
  } catch {
    return { errorCode: 'others' };
  }
  if (result.didCancel) {
    return { cancelled: true };
  }
  if (result.errorCode) {
    return { errorCode: result.errorCode };
  }
  const uri = result.assets?.[0]?.uri;
  return uri ? { uri } : { errorCode: 'others' };
};

export const commitImage = async (recipeId, tempUri) => {
  await mkdir(IMAGE_DIR);
  const fileName = `${recipeId}-${Date.now()}.jpg`;
  await copyFile(stripScheme(tempUri), `${IMAGE_DIR}/${fileName}`);
  return fileName;
};

export const getImageUri = fileName => {
  if (!fileName || fileName.includes('/')) {
    return null;
  }
  return `file://${IMAGE_DIR}/${fileName}`;
};

export const getRecipeImageSource = recipe => {
  if (recipe?.image?.source === 'bundled') {
    return recipeImages[recipe.image.key] ?? null;
  }
  const uri = getImageUri(recipe?.image?.fileName);
  return uri ? { uri } : null;
};

const removeIfPresent = async path => {
  try {
    if (await exists(path)) {
      await unlink(path);
    }
  } catch {}
};

export const deleteImage = async fileName => {
  const uri = getImageUri(fileName);
  if (uri) {
    await removeIfPresent(stripScheme(uri));
  }
};

export const discardTempImage = async tempUri => {
  if (tempUri) {
    await removeIfPresent(stripScheme(tempUri));
  }
};
