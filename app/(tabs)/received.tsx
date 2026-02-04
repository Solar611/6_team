import ReceivedQuestionList from '@/app/components/ReceivedQuestions';
import { COLORS } from '@/theme/_theme';
import { Text, View } from 'react-native';

export default function ReceivedPage() {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.BLACK_BG, padding: 24 }}>
      <Text
        style={{
          color: COLORS.WHITE_TEXT,
          fontSize: 22,
          fontWeight: '800',
          marginBottom: 20,
        }}
      >
        내가 받은 질문
      </Text>

      <ReceivedQuestionList questions={[]} />
    </View>
  );
}