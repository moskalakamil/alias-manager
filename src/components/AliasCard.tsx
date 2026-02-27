import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Alias} from '../types';

interface Props {
  alias: Alias;
  isActive: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

export function AliasCard({alias, isActive, onEdit, onDelete}: Props) {
  return (
    <TouchableOpacity
      style={[styles.card, isActive && styles.cardActive]}
      onPress={onEdit}
      activeOpacity={0.6}>
      <View style={styles.left}>
        <Text style={styles.name}>{alias.name}</Text>
        <Text style={styles.arrow}>→</Text>
        <Text style={styles.command} numberOfLines={1}>
          {alias.command}
        </Text>
      </View>
      <TouchableOpacity
        onPress={onDelete}
        style={styles.deleteBtn}
        hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}>
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E4E7',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  cardActive: {
    borderColor: '#18181B',
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minWidth: 0,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: '#18181B',
    fontFamily: 'Menlo',
  },
  arrow: {
    fontSize: 12,
    color: '#D4D4D8',
  },
  command: {
    flex: 1,
    fontSize: 13,
    color: '#71717A',
    fontFamily: 'Menlo',
  },
  deleteBtn: {
    marginLeft: 12,
    padding: 4,
  },
  deleteText: {
    color: '#D4D4D8',
    fontSize: 11,
    fontWeight: '600',
  },
});
