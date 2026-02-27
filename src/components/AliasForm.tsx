import {useState, useEffect, useRef} from 'react';
import {View, TextInput, TouchableOpacity, Text, StyleSheet} from 'react-native';
import {Alias} from '../types';

interface Props {
  editingAlias: Alias | null;
  isSaving: boolean;
  onAdd: (name: string, command: string) => Promise<boolean>;
  onEdit: (id: string, name: string, command: string) => Promise<void>;
  onCancel: () => void;
}

export function AliasForm({editingAlias, isSaving, onAdd, onEdit, onCancel}: Props) {
  const [name, setName] = useState('');
  const [command, setCommand] = useState('');
  const commandRef = useRef<TextInput>(null);
  const isEditing = editingAlias !== null;
  const canSubmit = !isSaving && name.trim().length > 0 && command.trim().length > 0;

  useEffect(() => {
    if (editingAlias) {
      setName(editingAlias.name);
      setCommand(editingAlias.command);
    } else {
      setName('');
      setCommand('');
    }
  }, [editingAlias]);

  const handleSubmit = async () => {
    if (!canSubmit) {
      return;
    }
    if (isEditing) {
      await onEdit(editingAlias!.id, name.trim(), command.trim());
    } else {
      const ok = await onAdd(name.trim(), command.trim());
      if (ok) {
        setName('');
        setCommand('');
      }
    }
  };

  const handleCancel = () => {
    setName('');
    setCommand('');
    onCancel();
  };

  return (
    <View style={styles.row}>
      <TextInput
        style={styles.nameInput}
        placeholder="alias"
        placeholderTextColor="#A1A1AA"
        value={name}
        onChangeText={setName}
        onSubmitEditing={() => commandRef.current?.focus()}
        returnKeyType="next"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TextInput
        ref={commandRef}
        style={styles.commandInput}
        placeholder="command"
        placeholderTextColor="#A1A1AA"
        value={command}
        onChangeText={setCommand}
        onSubmitEditing={handleSubmit}
        returnKeyType="done"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TouchableOpacity
        style={[styles.submitBtn, !canSubmit && styles.submitBtnDisabled]}
        onPress={handleSubmit}
        disabled={!canSubmit}>
        <Text style={styles.submitText}>{isEditing ? 'Save' : 'Add'}</Text>
      </TouchableOpacity>
      {isEditing && (
        <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  nameInput: {
    width: 150,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E4E4E7',
    borderRadius: 6,
    fontSize: 13,
    color: '#18181B',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Menlo',
  },
  commandInput: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#E4E4E7',
    borderRadius: 6,
    fontSize: 13,
    color: '#18181B',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Menlo',
  },
  submitBtn: {
    height: 38,
    paddingHorizontal: 18,
    backgroundColor: '#18181B',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitBtnDisabled: {
    backgroundColor: '#E4E4E7',
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  cancelBtn: {
    height: 38,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E4E4E7',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: {
    color: '#71717A',
    fontSize: 13,
    fontWeight: '500',
  },
});
