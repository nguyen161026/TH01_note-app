import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import CustomButton from '../components/CustomButton';

export default function NoteFormScreen({ route, navigation, onSaveNote }) {
  const existingNote = route.params?.note;
  const [title, setTitle] = useState(existingNote?.title || '');
  const [content, setContent] = useState(existingNote?.content || '');

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập tiêu đề ghi chú.');
      return;
    }

    const today = new Date().toLocaleDateString('vi-VN');
    onSaveNote({
      id: existingNote ? existingNote.id : Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      date: today,
    });

    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.form}>
        <Text style={styles.label}>Tiêu đề</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập tiêu đề ghi chú..."
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Nội dung</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Nhập nội dung chi tiết..."
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        <CustomButton
          title={existingNote ? 'Lưu thay đổi' : 'Thêm ghi chú'}
          onPress={handleSave}
          style={styles.saveBtn}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#F9FAFB',
    marginBottom: 18,
  },
  textArea: {
    height: 180,
  },
  saveBtn: {
    marginTop: 8,
  },
});