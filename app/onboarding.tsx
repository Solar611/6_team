import { COLORS } from '@/theme/_theme';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

export default function Onboarding() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const canSubmit = name.trim().length > 0 && email.trim().length > 0;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.BLACK_BG,
        padding: 24,
        justifyContent: 'center',
      }}
    >
      <Text
        style={{
          color: COLORS.WHITE_TEXT,
          fontSize: 28,
          fontWeight: '800',
          marginBottom: 8,
        }}
      >
        거의 다 왔어🏃‍♂️‍➡️
      </Text>

      <Text
        style={{
          color: COLORS.GRAY_TEXT,
          fontSize: 14,
          marginBottom: 32,
        }}
      >
        이름이랑 이메일만 알려줘
      </Text>

      <TextInput
        placeholder="이름(실명)"
        placeholderTextColor="#777"
        value={name}
        onChangeText={setName}
        style={{
          backgroundColor: '#111',
          color: '#fff',
          height: 48,
          borderRadius: 12,
          paddingHorizontal: 16,
          fontSize: 16,
          marginBottom: 12,
        }}
      />

      <TextInput
        placeholder="이메일"
        placeholderTextColor="#777"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={{
          backgroundColor: '#111',
          color: '#fff',
          height: 48,
          borderRadius: 12,
          paddingHorizontal: 16,
          fontSize: 16,
          marginBottom: 24,
        }}
      />

      <Pressable
        disabled={!canSubmit}
        onPress={() => router.push('/signup-done')}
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
          가입하기
        </Text>
      </Pressable>
    </View>
  );
}