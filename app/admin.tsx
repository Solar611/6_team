import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

export default function Admin() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      const raw = await AsyncStorage.getItem('USERS');
      setUsers(raw ? JSON.parse(raw) : []);
    };
    load();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text>가입 유저 목록</Text>
      {users.map((u, i) => (
        <Text key={i}>
          {i + 1}. {u.name} / {u.email}
        </Text>
      ))}
    </View>
  );
}
