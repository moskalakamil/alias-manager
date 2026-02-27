import {View, Text, StyleSheet} from 'react-native';

export function Hint() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Aliases are written to{' '}
        <Text style={styles.mono}>~/.zshrc</Text> under a managed section. Run{' '}
        <Text style={styles.mono}>source ~/.zshrc</Text> in your terminal to
        apply changes.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {marginTop: 20, maxWidth: 480},
  text: {color: '#9ca3af', fontSize: 12, lineHeight: 18},
  mono: {fontFamily: 'Menlo', color: '#6b7280'},
});
