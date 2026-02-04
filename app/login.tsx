import { COLORS } from '@/theme/_theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';

export default function Login() {
  const router = useRouter();
  const [value, setValue] = useState('');

  const canSubmit = value.trim().length > 0;

  const handleLogin = async () => {
    const raw = await AsyncStorage.getItem('USER');

    if (!raw) {
      Alert.alert('로그인 실패', '가입된 사용자를 찾을 수 없어');
      return;
    }

    const user = JSON.parse(raw);
    const input = value.replace(/\s/g, '');

    if (user.name === input || user.email === input) {
      router.replace('/(tabs)');
    } else {
      Alert.alert('로그인 실패', '이름 또는 이메일을 확인해줘');
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.BLACK_BG,
        justifyContent: 'center',
        padding: 24,
      }}
    >
      {/* background decoration */}
      <View
        style={{
          position: 'absolute',
          top: -120,
          right: -120,
          width: 260,
          height: 260,
          borderRadius: 130,
          backgroundColor: 'rgba(34,197,94,0.15)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: -160,
          left: -140,
          width: 300,
          height: 300,
          borderRadius: 150,
          backgroundColor: 'rgba(34,197,94,0.08)',
        }}
      />

      <Text
        style={{
          color: COLORS.WHITE_TEXT,
          fontSize: 28,
          fontWeight: '800',
          marginBottom: 12,
        }}
      >
        환영해👋
      </Text>

      <Text
        style={{
          color: COLORS.GRAY_TEXT,
          fontSize: 14,
          marginBottom: 40,
        }}
      >
        이름이나 이메일로 로그인해
      </Text>

      <TextInput
        placeholder="이름 또는 이메일"
        placeholderTextColor="#777"
        value={value}
        onChangeText={setValue}
        autoCapitalize="none"
        autoCorrect={false}
        style={{
          backgroundColor: '#111',
          color: '#fff',
          height: 48,
          borderRadius: 12,
          paddingHorizontal: 16,
          fontSize: 16,
          marginBottom: 32,
        }}
      />

      <Pressable
        disabled={!canSubmit}
        onPress={handleLogin}
        style={{
          paddingVertical: 14,
          borderRadius: 999,
          backgroundColor: canSubmit ? COLORS.LIME_MAIN : '#333',
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            color: COLORS.BLACK_BG,
            fontSize: 16,
            fontWeight: '700',
          }}
        >
          로그인
        </Text>
      </Pressable>
    </View>
  );
}