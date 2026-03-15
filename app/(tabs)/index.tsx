import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { GoalList } from '@/components/goal-list';
import { Goal } from '@/types/goal';

export default function HomeScreen() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [text, setText] = useState('');

  const handleAddGoal = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newGoal: Goal = {
      id: Date.now().toString(),
      title: trimmed,
      done: false,
    };

    setGoals((prev) => [newGoal, ...prev]);
    setText('');
  };

  const handleToggleDone = (id: string) => {
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              done: !goal.done,
            }
          : goal,
      ),
    );
  };

  const handleDelete = (id: string) => {
    setGoals((prev) => prev.filter((goal) => goal.id !== id));
  };

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.inner}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ThemedText type="title" style={styles.title}>
          Goal Tracker
        </ThemedText>

        <View style={styles.inputRow}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Add a new goal..."
            placeholderTextColor="#9BA1A6"
            onSubmitEditing={handleAddGoal}
            returnKeyType="done"
            style={styles.input}
          />
          <TouchableOpacity
            onPress={handleAddGoal}
            style={[styles.addButton, !text.trim() && styles.addButtonDisabled]}
            disabled={!text.trim()}>
            <ThemedText type="defaultSemiBold" style={styles.addButtonText}>
              Add
            </ThemedText>
          </TouchableOpacity>
        </View>

        <GoalList goals={goals} onToggleDone={handleToggleDone} onDelete={handleDelete} />
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 16,
    gap: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E1E3E5',
    backgroundColor: '#FFFFFF',
    fontSize: 16,
  },
  addButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#0a7ea4',
  },
  addButtonDisabled: {
    opacity: 0.4,
  },
  addButtonText: {
    color: '#FFFFFF',
  },
});
