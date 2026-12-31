import { StyleSheet, Text, View } from 'react-native';
import { colors, sizes, spacing, typography } from '../theme';
import Button from './Button';
import IconButton from './IconButton';
import { Input } from './TextField';
import StepNumber from './StepNumber';

const COPY = {
  ingredient: {
    title: 'Ingredients',
    unit: ['item', 'items'],
    add: 'Add ingredient',
  },
  step: { title: 'Steps', unit: ['step', 'steps'], add: 'Add step' },
};

const ListEditor = ({
  kind,
  rows,
  onChangeRow,
  onAdd,
  onRemove,
  focusId = null,
  error,
}) => {
  const copy = COPY[kind];
  const isIngredient = kind === 'ingredient';
  const count = `${rows.length} ${copy.unit[rows.length === 1 ? 0 : 1]}`;

  return (
    <View>
      <View style={styles.header}>
        <Text style={typography.label} accessibilityRole="header">
          {copy.title}
        </Text>
        <Text style={typography.caption}>{count}</Text>
      </View>
      <View style={styles.rows}>
        {rows.map((row, index) => {
          const n = index + 1;
          return (
            <View
              key={row.id}
              style={[styles.row, !isIngredient && styles.stepRow]}
            >
              {isIngredient ? (
                <>
                  <Input
                    value={row.quantity}
                    onChangeText={quantity => onChangeRow(row.id, { quantity })}
                    placeholder="Qty"
                    style={styles.qty}
                    accessibilityLabel={`Quantity, ingredient ${n}`}
                  />
                  <Input
                    value={row.name}
                    onChangeText={name => onChangeRow(row.id, { name })}
                    placeholder="Ingredient"
                    style={styles.flex}
                    autoFocus={row.id === focusId}
                    accessibilityLabel={`Ingredient ${n}`}
                  />
                </>
              ) : (
                <>
                  <View style={styles.stepNumber}>
                    <StepNumber number={n} />
                  </View>
                  <Input
                    value={row.text}
                    onChangeText={text => onChangeRow(row.id, { text })}
                    placeholder="Describe this step"
                    multiline
                    minHeight={72}
                    style={styles.flex}
                    autoFocus={row.id === focusId}
                    accessibilityLabel={`Step ${n}`}
                  />
                </>
              )}
              {rows.length > 1 ? (
                <IconButton
                  icon="close"
                  onPress={() => onRemove(row.id)}
                  accessibilityLabel={`Remove ${kind} ${n}`}
                />
              ) : (
                <View style={styles.spacer} />
              )}
            </View>
          );
        })}
      </View>
      <View style={styles.addRow}>
        <Button
          title={copy.add}
          variant="pill"
          onPress={onAdd}
          accessibilityLabel={copy.add}
        />
      </View>
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: spacing.sm,
  },
  rows: { gap: spacing.smd },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  stepRow: { alignItems: 'flex-start' },
  stepNumber: { height: sizes.input, justifyContent: 'center' },
  qty: { width: 88 },
  flex: { flex: 1 },
  spacer: { width: sizes.iconButton },
  addRow: { flexDirection: 'row', marginTop: spacing.smd },
  errorText: { ...typography.caption, color: colors.danger, marginTop: 6 },
});

export default ListEditor;
