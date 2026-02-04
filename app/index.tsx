import { COLORS } from '@/theme/_theme';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function Entry() {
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
    backgroundColor: 'rgba(89, 201, 130, 0.15)',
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
    backgroundColor: 'rgba(66, 205, 117, 0.08)',
  }}
/>
      <Text
        style={{
          color: COLORS.WHITE_TEXT,
          fontSize: 42,
          fontWeight: '800',
          marginBottom: 12,
        }}
      >
        PING2
      </Text>

      <Text
        style={{
          color: COLORS.GRAY_TEXT,
          fontSize: 16,
          marginBottom: 48,
          textAlign: 'center',
        }}
      >
        오늘은 누구에게 핑 찍을까✨
      </Text>

      {/* 처음 왔어 */}
      <Pressable
        onPress={() => router.push('/signup')}
        style={{
          width: '100%',
          paddingVertical: 14,
          borderRadius: 999,
          backgroundColor: COLORS.LIME_MAIN,
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <Text
          style={{
            color: COLORS.BLACK_BG,
            fontSize: 16,
            fontWeight: '700',
          }}
        >
          처음 왔어?
        </Text>
      </Pressable>

      {/* 로그인 */}
      <Pressable
        onPress={() => router.push('/login')}
        style={{
          width: '100%',
          paddingVertical: 14,
          borderRadius: 999,
          borderWidth: 1,
          borderColor: COLORS.GRAY_TEXT,
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            color: COLORS.WHITE_TEXT,
            fontSize: 16,
            fontWeight: '600',
          }}
        >
          로그인하기
        </Text>
      </Pressable>
    </View>
  );
}