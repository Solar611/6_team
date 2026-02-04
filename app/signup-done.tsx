import { COLORS } from '@/theme/_theme';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function SignupDone() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.BLACK_BG,
        justifyContent: 'center',
        alignItems: 'center',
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
          fontSize: 30,
          fontWeight: '800',
          marginBottom: 12,
        }}
      >
        가입 완료 🎉
      </Text>

      <Text
        style={{
          color: COLORS.GRAY_TEXT,
          fontSize: 14,
          marginBottom: 48,
          textAlign: 'center',
        }}
      >
        이제 투표를 시작해볼까?
      </Text>

      <Pressable
        onPress={() => router.replace('/(tabs)')}
        style={{
          paddingVertical: 14,
          paddingHorizontal: 36,
          borderRadius: 999,
          backgroundColor: COLORS.LIME_MAIN,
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
          투표 시작하기
        </Text>
      </Pressable>
    </View>
  );
}