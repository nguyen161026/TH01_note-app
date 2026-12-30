import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import CustomButton from '../components/CustomButton';

export default function NoteDetailScreen({
  route,
  navigation,
  notes = [],
  onDeleteNote,
}) {
  const noteId = route?.params?.noteId;
  const note = notes.find((n) => String(n.id) === String(noteId));

  if (!note) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Không tìm thấy ghi chú.</Text>
      </View>
    );
  }

  const performDelete = () => {
    const idToDelete = note.id;

    if (typeof onDeleteNote === 'function') {
      onDeleteNote(idToDelete);
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('NoteList');
    }
  };

  const handleDelete = () => {
    if (Platform.OS === 'web') {
      const confirmed = window.confirm(
        'Bạn có chắc chắn muốn xóa ghi chú này?'
      );
      if (confirmed) {
        performDelete();
      }
      return;
    }

    Alert.alert('Xóa ghi chú', 'Bạn có chắc chắn muốn xóa ghi chú này?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: performDelete,
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.date}>Cập nhật: {note.date}</Text>
        <Text style={styles.title}>{note.title}</Text>
        <View style={styles.divider} />
        <Text style={styles.body}>{note.content}</Text>
      </ScrollView>

      <View style={styles.actions}>
        <CustomButton
          title="Chỉnh sửa"
          variant="outline"
          style={styles.actionBtn}
          onPress={() => navigation.navigate('NoteForm', { note })}
        />
        <CustomButton
          title="Xóa"
          variant="danger"
          style={styles.actionBtn}
          onPress={handleDelete}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFound: {
    fontSize: 16,
    color: '#6B7280',
  },
  content: {
    padding: 20,
  },
  date: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 14,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#374151',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
  },
  actionBtn: {
    flex: 1,
  },
});