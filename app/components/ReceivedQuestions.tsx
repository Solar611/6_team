import EmojiReactionRow from '@/app/components/EmojiReactionRow';
import { COLORS } from '@/theme/_theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

interface Props {
  questions: string[];
}

export default function ReceivedQuestionList({ questions }: Props) {
  const [list, setList] = useState<string[]>(questions);

  useEffect(() => {
    const load = async () => {
      // if parent already provided data, use it
      if (questions && questions.length > 0) {
        setList(questions);
        return;
      }

      // fallback: load from TOP_QUESTIONS
      const raw = await AsyncStorage.getItem('TOP_QUESTIONS');
      if (!raw) return;

      const obj = JSON.parse(raw);
      if (obj && typeof obj === 'object') {
        setList(Object.keys(obj));
      }
    };

    load();
  }, [questions]);

  if (list.length === 0) {
    return (
      <Text style={{ color: COLORS.GRAY_TEXT }}>
        아직 받은 질문이 없어 🥲
      </Text>
    );
  }

  return (
    <View>
      {list.map(q => (
        <View
          key={q}
          style={{
            backgroundColor: '#111',
            borderRadius: 16,
            padding: 16,
            marginBottom: 14,
          }}
        >
          <Text
            style={{
              color: COLORS.WHITE_TEXT,
              marginBottom: 8,
              lineHeight: 22,
            }}
          >
            {q}
          </Text>

          <EmojiReactionRow questionId={q} />
        </View>
      ))}
    </View>
  );
}