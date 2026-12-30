import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import NoteCard from '../components/NoteCard';
import CustomButton from '../components/CustomButton';

export default function NoteListScreen({ navigation, notes }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => navigation.navigate('NoteDetail', { noteId: item.id })}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Chưa có ghi chú nào. Hãy thêm ghi chú mới!</Text>
        }
      />
      <View style={styles.bottomBar}>
        <CustomButton
          title="+ Thêm ghi chú mới"
          onPress={() => navigation.navigate('NoteForm')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 40,
    fontSize: 15,
  },
  bottomBar: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
});