import {View, Text, StyleSheet} from 'react-native';
import {Status} from '../types';

interface Props {
  status: Status;
}

export function Toast({status}: Props) {
  return (
    <View style={[styles.toast, !status.ok && styles.toastError]}>
      <Text style={[styles.text, !status.ok && styles.textError]}>
        {status.text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    marginTop: 16,
    backgroundColor: '#d1fae5',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    maxWidth: 480,
    alignSelf: 'stretch',
  },
  toastError: {backgroundColor: '#fee2e2'},
  text: {color: '#065f46', fontSize: 13, fontWeight: '500'},
  textError: {color: '#991b1b'},
});
