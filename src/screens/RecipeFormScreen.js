import { useHeaderHeight } from '@react-navigation/elements';
import { useEffect } from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import BottomBar from '../components/BottomBar';
import Button from '../components/Button';
import ImagePickerField from '../components/ImagePickerField';
import ListEditor from '../components/ListEditor';
import TextField from '../components/TextField';
import TypeSelect from '../components/TypeSelect';
import { TITLE_MAX_LENGTH } from '../models/Recipe';
import useRecipeForm from '../hooks/useRecipeForm';
import { ROUTES } from '../navigation/routes';
import { colors, spacing, typography } from '../theme';

const RecipeFormScreen = ({ navigation, route }) => {
  const form = useRecipeForm(route.params);
  const { values, errors, saving, savedId } = form;
  const headerHeight = useHeaderHeight();
  const { discardChanges } = form;

  useEffect(() => () => discardChanges(), [discardChanges]);

  useEffect(() => {
    if (savedId == null) {
      return;
    }
    if (form.isEdit) {
      navigation.goBack();
    } else {
      navigation.replace(ROUTES.RECIPE_DETAIL, { recipeId: savedId });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [savedId]);

  if (form.notFound) {
    return (
      <View style={styles.screen}>
        <Text style={styles.notFound}>This recipe no longer exists.</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior="padding"
        keyboardVerticalOffset={headerHeight}
      >
        <ScrollView
          style={[styles.flex, saving && styles.saving]}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          pointerEvents={saving ? 'none' : 'auto'}
        >
          <ImagePickerField
            source={form.previewSource}
            onPress={form.pickPhoto}
            onRemove={form.removePhoto}
          />
          <TextField
            label="Title"
            value={values.title}
            onChangeText={text => form.setField('title', text)}
            maxLength={TITLE_MAX_LENGTH}
            placeholder="e.g. Nasi Lemak"
            error={errors.title}
            testID="field-title"
          />
          <View>
            <Text style={[typography.label, styles.fieldLabel]}>
              Recipe type
            </Text>
            <TypeSelect
              variant="field"
              types={form.types}
              value={values.typeId}
              onChange={typeId => form.setField('typeId', typeId)}
              error={!!errors.typeId}
            />
            {!!errors.typeId && (
              <Text style={styles.errorText}>{errors.typeId}</Text>
            )}
          </View>
          <TextField
            label="Description (optional)"
            value={values.description}
            onChangeText={text => form.setField('description', text)}
            multiline
            minHeight={96}
            testID="field-description"
          />
          <ListEditor
            kind="ingredient"
            rows={values.ingredients}
            onChangeRow={form.changeIngredient}
            onAdd={form.addIngredient}
            onRemove={form.removeIngredient}
            focusId={form.focusId}
            error={errors.ingredients}
          />
          <ListEditor
            kind="step"
            rows={values.steps}
            onChangeRow={form.changeStep}
            onAdd={form.addStep}
            onRemove={form.removeStep}
            focusId={form.focusId}
            error={errors.steps}
          />
        </ScrollView>
        <BottomBar>
          <Button title="Save recipe" onPress={form.submit} loading={saving} />
        </BottomBar>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    gap: spacing.lg,
  },
  saving: { opacity: 0.5 },
  fieldLabel: { marginBottom: spacing.sm },
  errorText: { ...typography.caption, color: colors.danger, marginTop: 6 },
  notFound: {
    ...typography.body,
    color: colors.textMuted,
    padding: spacing.lg,
  },
});

export default RecipeFormScreen;
