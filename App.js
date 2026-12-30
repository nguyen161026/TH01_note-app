import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { initialNotes } from './data/initialNotes';
import NoteListScreen from './screens/NoteListScreen';
import NoteDetailScreen from './screens/NoteDetailScreen';
import NoteFormScreen from './screens/NoteFormScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [notes, setNotes] = useState(initialNotes);

  const handleSaveNote = (savedNote) => {
    setNotes((prev) => {
      const exists = prev.some((n) => n.id === savedNote.id);
      if (exists) {
        return prev.map((n) => (n.id === savedNote.id ? savedNote : n));
      }
      return [savedNote, ...prev];
    });
  };

  const handleDeleteNote = (noteId) => {
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="NoteList"
        screenOptions={{
          headerStyle: { backgroundColor: '#2563EB' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen name="NoteList" options={{ title: 'Danh sách ghi chú' }}>
          {(props) => <NoteListScreen {...props} notes={notes} />}
        </Stack.Screen>

        <Stack.Screen name="NoteDetail" options={{ title: 'Chi tiết ghi chú' }}>
          {(props) => (
            <NoteDetailScreen
              {...props}
              notes={notes}
              onDeleteNote={handleDeleteNote}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="NoteForm"
          options={({ route }) => ({
            title: route.params?.note ? 'Chỉnh sửa ghi chú' : 'Thêm ghi chú mới',
          })}
        >
          {(props) => <NoteFormScreen {...props} onSaveNote={handleSaveNote} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}