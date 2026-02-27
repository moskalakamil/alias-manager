import {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import {useAliases} from '../hooks/useAliases';
import {AliasCard} from '../components/AliasCard';
import {AliasForm} from '../components/AliasForm';
import {Toast} from '../components/Toast';
import {Hint} from '../components/Hint';
import {Alias} from '../types';

export function HomeScreen() {
  const {aliases, shellFile, loading, isSaving, status, addAlias, editAlias, deleteAlias} =
    useAliases();
  const [editingAlias, setEditingAlias] = useState<Alias | null>(null);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#18181B" />
      </View>
    );
  }

  const handleDelete = (id: string) => {
    deleteAlias(id);
    if (editingAlias?.id === id) {
      setEditingAlias(null);
    }
  };

  const handleEdit = async (id: string, name: string, command: string) => {
    await editAlias(id, name, command);
    setEditingAlias(null);
  };

  const renderItem = ({item}: {item: Alias}) => (
    <AliasCard
      alias={item}
      isActive={editingAlias?.id === item.id}
      onEdit={() => setEditingAlias(item)}
      onDelete={() => handleDelete(item.id)}
    />
  );

  return (
    <View style={styles.root}>
      <View style={styles.inner}>
        <View style={styles.header}>
          <Text style={styles.title}>Alias Manager</Text>
          <Text style={styles.subtitle}>{shellFile}</Text>
        </View>

        <AliasForm
          editingAlias={editingAlias}
          isSaving={isSaving}
          onAdd={addAlias}
          onEdit={handleEdit}
          onCancel={() => setEditingAlias(null)}
        />

        {aliases.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              No aliases yet — add your first one above.
            </Text>
          </View>
        ) : (
          <FlatList
            data={aliases}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            ItemSeparatorComponent={ItemSeparator}
          />
        )}

        {status ? <Toast status={status} /> : null}
        <Hint />
      </View>
    </View>
  );
}

const ItemSeparator = () => <View style={styles.separator} />;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
  },
  inner: {
    flex: 1,
    maxWidth: 780,
    alignSelf: 'center',
    width: '100%',
    paddingHorizontal: 32,
    paddingTop: 36,
    paddingBottom: 20,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#18181B',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12,
    color: '#A1A1AA',
    marginTop: 3,
    fontFamily: 'Menlo',
  },
  separator: {
    height: 6,
  },
  empty: {
    paddingVertical: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#A1A1AA',
  },
});
