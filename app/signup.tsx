import { COLORS } from '@/theme/_theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';

const ALLOWED_USERS = [
    '고우혁', '김정우', '안혜빈', '이성원', '전수복',
    '김정섭', '석영민', '조정민', '진민성', '김채연',
    '류동균', '문치호', '정진희', '최낙원', '김승기',
    '마재민', '이태호', '장혁준', '김민우', '김한샘',
    '이유희', '장예진', '라정솔', '안유빈', '윤태빈',
    '임효선', '이현수', '이연아', '김민지'
];

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const normalizedName = name.replace(/\s/g, '');
  const normalizedEmail = email.trim();

  const canSubmit = normalizedName.length > 0 && normalizedEmail.length > 0;

  const handleSignup = async () => {
    if (!ALLOWED_USERS.includes(normalizedName)) {
      Alert.alert('가입 불가', '초대된 사용자만 가입할 수 있어');
      return;
    }

    await AsyncStorage.setItem(
      'USER',
      JSON.stringify({ name: normalizedName, email: normalizedEmail })
    );

    router.push('/signup-done');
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
        처음이라면
      </Text>

      <Text
        style={{
          color: COLORS.GRAY_TEXT,
          fontSize: 14,
          marginBottom: 40,
        }}
      >
        이름이랑 이메일만 알려줘
      </Text>

      <TextInput
        placeholder="이름(실명)"
        placeholderTextColor="#777"
        value={name}
        onChangeText={setName}
        autoCorrect={false}
        autoCapitalize="none"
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
        autoCorrect={false}
        keyboardType="email-address"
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
        onPress={handleSignup}
        style={{
          paddingVertical: 14,
          borderRadius: 999,
          backgroundColor: canSubmit
            ? COLORS.LIME_MAIN
            : '#333',
          alignItems: 'center',
          shadowColor: '#000',
          shadowOpacity: 0.25,
          shadowRadius: 6,
          shadowOffset: { width: 0, height: 4 },
          elevation: 4,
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