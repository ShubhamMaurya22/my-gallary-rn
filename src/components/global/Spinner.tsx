import React from 'react';
import { ActivityIndicator, View, StyleSheet, Modal } from 'react-native';

const Spinner = ({ visible = false }: { visible: boolean }) => {
  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={styles.overlay}>
        <ActivityIndicator size="large" color="#5065A4" />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Spinner;
