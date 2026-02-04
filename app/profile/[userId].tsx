const { userId } = useLocalSearchParams();import { COLORS } from '@/theme/_theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function MyProfile() {
  const { userId } = useLocalSearchParams<{ userId: string }>();
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.BLACK_BG, padding: 24 }}>
      <Pressable onPress={() => router.back()}>
        <Text style={{ color: COLORS.GRAY_TEXT, marginBottom: 20 }}>← 뒤로</Text>
      </Pressable>

      <Text style={{ color: COLORS.WHITE_TEXT, fontSize: 26, fontWeight: '800', marginBottom: 12 }}>
        {userId} (나)
      </Text>

      <Text style={{ color: COLORS.GRAY_TEXT, marginBottom: 32 }}>
        여긴 너만 볼 수 있는 공간이야
      </Text>

      <View
        style={{
          backgroundColor: '#111',
          borderRadius: 16,
          padding: 20,
        }}
      >
        <Text style={{ color: COLORS.WHITE_TEXT, marginBottom: 12 }}>
          아직은 아무 것도 없지만
        </Text>
        <Text style={{ color: COLORS.GRAY_TEXT }}>
          여기에 로그아웃, 히스토리, 설정이 들어갈 예정
        </Text>
      </View>
    </View>
  );
}