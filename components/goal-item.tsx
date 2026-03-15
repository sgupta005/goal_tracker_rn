import { FC } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Goal } from '@/types/goal';
import { useThemeColor } from '@/hooks/use-theme-color';

type Props = {
  goal: Goal;
  onToggleDone: () => void;
  onDelete: () => void;
};

export const GoalItem: FC<Props> = ({ goal, onToggleDone, onDelete }) => {
  const textColor = useThemeColor({}, 'text');
  const mutedColor = useThemeColor(
    { light: '#6B7280', dark: '#9CA3AF' },
    'icon'
  );

  return (
    <View style={styles.row}>
      <TouchableOpacity onPress={onToggleDone} style={styles.mainArea}>
        <View style={[styles.checkbox, goal.done && styles.checkboxDone]}>
          {goal.done && <View style={styles.checkboxInner} />}
        </View>
        <ThemedText
          style={[
            styles.text,
            { color: goal.done ? mutedColor : textColor },
            goal.done && styles.textDone,
          ]}
          numberOfLines={2}>
          {goal.title}
        </ThemedText>
      </TouchableOpacity>

      <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
        <ThemedText style={styles.deleteText}>✕</ThemedText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E3E5',
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
  },
  mainArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: '#C1C5C9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDone: {
    borderColor: '#0a7ea4',
    backgroundColor: '#0a7ea4',
  },
  checkboxInner: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
  },
  text: {
    flex: 1,
    fontSize: 16,
  },
  textDone: {
    textDecorationLine: 'line-through',
  },
  deleteButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  deleteText: {
    fontSize: 16,
    color: '#9F1239',
  },
});

