import { COLORS } from '@/theme/_theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

export default function ResultScreen() {
  const router = useRouter();
  const { results } = useLocalSearchParams();

  const parsed: Record<string, number> = results
    ? JSON.parse(results as string)
    : {};

  const entries = Object.entries(parsed).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...entries.map(([, v]) => v));

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: COLORS.BLACK_BG,
        paddingHorizontal: 24,
        paddingTop: 140,
        paddingBottom: 24,
      }}
    >
      <Text
        style={{
          color: COLORS.WHITE_TEXT,
          fontSize: 32,
          fontWeight: '800',
          marginBottom: 32,
          textAlign: 'center',
        }}
      >
        결과 👀
      </Text>

      {entries.map(([name, count], idx) => (
        <View
          key={name}
          style={{
            marginBottom: 20,
            padding: 16,
            borderRadius: 14,
            backgroundColor: COLORS.BLACK_CARD,
            borderWidth: 1,
            borderColor: 'rgba(34,197,94,0.25)',
          }}
        >
          <Text
            style={{
              color: COLORS.WHITE_TEXT,
              fontSize: 16,
              marginBottom: 8,
            }}
          >
            {idx + 1}. {name}
          </Text>

          <View
            style={{
              height: 10,
              backgroundColor: '#111',
              borderRadius: 6,
            }}
          >
            <View
              style={{
                height: 10,
                width: `${(count / max) * 100}%`,
                backgroundColor: COLORS.LIME_MAIN,
                borderRadius: 6,
              }}
            />
          </View>

          <Text
            style={{
              marginTop: 6,
              color: COLORS.GRAY_TEXT,
              fontSize: 12,
            }}
          >
            {count}표
          </Text>
        </View>
      ))}

      <Text
        onPress={() => router.replace('/(tabs)')}
        style={{
          marginTop: 24,
          color: COLORS.LIME_MAIN,
          textAlign: 'center',
          fontSize: 14,
        }}
      >
        홈으로 돌아가기 →
      </Text>
    </ScrollView>
  );
}