import EmojiReactionRow from '@/app/components/EmojiReactionRow';
import { COLORS } from '@/theme/_theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

export default function ProfileByName() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const router = useRouter();
  const [topQuestions, setTopQuestions] = useState<string[]>([]);

  useEffect(() => {
    const load = async () => {
      const raw = await AsyncStorage.getItem('TOP_QUESTIONS');
      if (!raw) return;

      const obj = JSON.parse(raw);
      if (obj && typeof obj === 'object') {
        setTopQuestions(Object.keys(obj).slice(0, 1)); // 일단 1개만
      }
    };
    load();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.BLACK_BG, padding: 24 }}>
      <Pressable onPress={() => router.back()}>
        <Text style={{ color: COLORS.GRAY_TEXT, marginBottom: 20 }}>← 뒤로</Text>
      </Pressable>

      <Text style={{ color: COLORS.WHITE_TEXT, fontSize: 26, fontWeight: '800', marginBottom: 12 }}>
        {name}
      </Text>

      <Text style={{ color: COLORS.GRAY_TEXT, marginBottom: 24 }}>
        요즘 이런 질문으로 많이 불렸어
      </Text>

      {topQuestions.length === 0 ? (
        <Text style={{ color: COLORS.GRAY_TEXT }}>
          아직 받은 질문이 없어
        </Text>
      ) : (
        topQuestions.map(q => (
          <View
            key={q}
            style={{
              backgroundColor: '#111',
              borderRadius: 16,
              padding: 16,
              marginBottom: 14,
            }}
          >
            <Text style={{ color: COLORS.WHITE_TEXT, marginBottom: 8 }}>
              {q}
            </Text>
            <EmojiReactionRow questionId={q} />
          </View>
        ))
      )}
    </View>
  );
}