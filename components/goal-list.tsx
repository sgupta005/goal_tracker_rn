import { FC } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Goal } from '@/types/goal';
import { GoalItem } from '@/components/goal-item';
import { useThemeColor } from '@/hooks/use-theme-color';

type Props = {
  goals: Goal[];
  onToggleDone: (id: string) => void;
  onDelete: (id: string) => void;
};

export const GoalList: FC<Props> = ({ goals, onToggleDone, onDelete }) => {
  const textColor = useThemeColor({}, 'text');

  if (!goals.length) {
    return (
      <View style={[styles.flex, styles.emptyContainer]}>
        <ThemedText style={[styles.emptyText, { color: textColor }]}>
          No goals yet. Add your first goal above.
        </ThemedText>
      </View>
    );
  }

  return (
    <FlatList
      data={goals}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <GoalItem
          goal={item}
          onToggleDone={() => onToggleDone(item.id)}
          onDelete={() => onDelete(item.id)}
        />
      )}
      contentContainerStyle={styles.flexGrow}
      style={styles.flex}
    />
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  flexGrow: {
    paddingTop: 8,
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
  },
});

