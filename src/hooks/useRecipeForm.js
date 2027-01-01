import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { showError, showSuccess } from '../components/Toast';
import Recipe from '../models/Recipe';
import {
  commitImage,
  deleteImage,
  discardTempImage,
  getRecipeImageSource,
} from '../services/ImageStorageService';
import {
  recipeAdded,
  recipeUpdated,
  selectRecipeById,
} from '../store/recipesSlice';
import { selectRecipeTypes } from '../store/recipeTypesSlice';
import useImagePicker from './useImagePicker';

let counter = 0;
const newId = prefix =>
  `${prefix}-${Date.now().toString(36)}${(counter++).toString(
    36,
  )}${Math.random().toString(36).slice(2, 6)}`;

const blankIngredient = () => ({ id: newId('i'), name: '', quantity: '' });
const blankStep = () => ({ id: newId('s'), text: '' });

const initialValues = (recipe, typeId) => {
  if (recipe) {
    return {
      title: recipe.title,
      typeId: recipe.typeId,
      description: recipe.description,
      image: recipe.image,
      ingredients: recipe.ingredients.length
        ? recipe.ingredients.map(item => ({ ...item }))
        : [blankIngredient()],
      steps: recipe.steps.length
        ? recipe.steps.map(step => ({ ...step }))
        : [blankStep()],
    };
  }
  return {
    title: '',
    typeId: typeId ?? null,
    description: '',
    image: null,
    ingredients: [blankIngredient()],
    steps: [blankStep()],
  };
};

const toRecipe = (values, extra = {}) =>
  new Recipe({
    ...values,
    typeId: values.typeId ?? '',
    ...extra,
  });

const useRecipeForm = ({ recipeId, typeId } = {}) => {
  const dispatch = useDispatch();
  const types = useSelector(selectRecipeTypes);
  const existing = useSelector(state =>
    recipeId ? selectRecipeById(state, recipeId) : undefined,
  );
  const { choosePhoto } = useImagePicker();
  const validTypeIds = useMemo(() => types.map(type => type.id), [types]);

  const [values, setValues] = useState(() => initialValues(existing, typeId));
  const [tempUri, setTempUri] = useState(null);
  const [errors, setErrors] = useState({});
  const [focusId, setFocusId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState(null);
  const tempUriRef = useRef(null);
  tempUriRef.current = tempUri;

  useEffect(() => {
    if (Object.keys(errors).length === 0) {
      return;
    }
    const still = toRecipe(values).validate(validTypeIds);
    const next = {};
    Object.keys(errors).forEach(key => {
      if (still[key]) {
        next[key] = errors[key];
      }
    });
    if (Object.keys(next).length !== Object.keys(errors).length) {
      setErrors(next);
    }
  }, [values, errors, validTypeIds]);

  const setField = useCallback(
    (field, value) => setValues(prev => ({ ...prev, [field]: value })),
    [],
  );

  const changeRow = useCallback(
    (field, id, patch) =>
      setValues(prev => ({
        ...prev,
        [field]: prev[field].map(row =>
          row.id === id ? { ...row, ...patch } : row,
        ),
      })),
    [],
  );

  const addRow = useCallback((field, make) => {
    const row = make();
    setFocusId(row.id);
    setValues(prev => ({ ...prev, [field]: [...prev[field], row] }));
  }, []);

  const removeRow = useCallback(
    (field, id) =>
      setValues(prev => ({
        ...prev,
        [field]: prev[field].filter(row => row.id !== id),
      })),
    [],
  );

  const pickPhoto = useCallback(async () => {
    const uri = await choosePhoto();
    if (uri) {
      await discardTempImage(tempUriRef.current);
      setTempUri(uri);
    }
  }, [choosePhoto]);

  const removePhoto = useCallback(() => {
    discardTempImage(tempUriRef.current);
    setTempUri(null);
    setField('image', null);
  }, [setField]);

  const discardChanges = useCallback(
    () => discardTempImage(tempUriRef.current),
    [],
  );

  const previewSource = tempUri
    ? { uri: tempUri }
    : getRecipeImageSource({ image: values.image });

  const submit = useCallback(async () => {
    const found = toRecipe(values).validate(validTypeIds);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      return { ok: false, errors: found };
    }

    setSaving(true);
    const id = existing?.id ?? newId('r');
    let newFileName = null;
    try {
      let image = values.image;
      if (tempUri) {
        newFileName = await commitImage(id, tempUri);
        image = { source: 'file', fileName: newFileName };
      }
      const draft = toRecipe(values, { image });
      const recipe = existing
        ? Recipe.fromJSON(existing)
            .withChanges({ ...draft.toJSON(), image })
            .normalize()
        : new Recipe({
            ...draft.toJSON(),
            id,
            createdAt: new Date().toISOString(),
          }).normalize();
      dispatch(
        existing
          ? recipeUpdated(recipe.toJSON())
          : recipeAdded(recipe.toJSON()),
      );
    } catch {
      await deleteImage(newFileName);
      setSaving(false);
      if (existing) {
        showError("Couldn't save changes", 'Please try again.');
      } else {
        showError("Couldn't add the recipe", 'Please try again.');
      }
      return { ok: false };
    }
    const oldFileName = existing?.image?.fileName;
    const keptFileName = newFileName ?? values.image?.fileName ?? null;
    if (oldFileName && oldFileName !== keptFileName) {
      await deleteImage(oldFileName);
    }
    await discardTempImage(tempUri);
    setSaving(false);
    setSavedId(id);
    const savedTitle = values.title.trim();
    if (existing) {
      showSuccess('Changes saved', `${savedTitle} was updated.`);
    } else {
      showSuccess('Recipe added', `${savedTitle} was saved.`);
    }
    return { ok: true, recipeId: id };
  }, [values, validTypeIds, existing, tempUri, dispatch]);

  return {
    isEdit: !!recipeId,
    notFound: !!recipeId && !existing,
    values,
    errors,
    saving,
    savedId,
    previewSource,
    focusId,
    types,
    setField,
    changeIngredient: (id, patch) => changeRow('ingredients', id, patch),
    changeStep: (id, patch) => changeRow('steps', id, patch),
    addIngredient: () => addRow('ingredients', blankIngredient),
    addStep: () => addRow('steps', blankStep),
    removeIngredient: id => removeRow('ingredients', id),
    removeStep: id => removeRow('steps', id),
    pickPhoto,
    removePhoto,
    discardChanges,
    submit,
  };
};

export default useRecipeForm;
