import EmojiReactionRow from '@/app/components/EmojiReactionRow';
import SideDrawer from '@/app/components/SideDrawer';
import { COLORS } from '@/theme/_theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';


export default function Home() {
  const router = useRouter();
  const [userName, setUserName] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [topQuestions, setTopQuestions] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);




  useEffect(() => {
    const init = async () => {
      let raw = await AsyncStorage.getItem('USER');

      // DEV ONLY: 개발 중에는 더미 유저 자동 주입
      if (!raw && __DEV__) {
        const dummyUser = { name: '라정솔', email: 'dev@ping.app' };
        await AsyncStorage.setItem('USER', JSON.stringify(dummyUser));
        raw = JSON.stringify(dummyUser);
      }

      if (!raw) {
        router.replace('/signup');
        return;
      }

      const user = JSON.parse(raw);
      setUserName(user.name);
      setUserEmail(user.email);
      const userKey = `TOP_QUESTIONS_${user.email}`;
      // TOP_QUESTIONS: JSON object map { [questionText]: count }
      const topsRaw = await AsyncStorage.getItem(userKey);
      if (topsRaw) {
        try {
          const obj = JSON.parse(topsRaw);
          if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
            const sorted = Object.entries(obj as Record<string, number>)
              .sort((a, b) => (b[1] as number) - (a[1] as number))
              .slice(0, 3)
              .map(([question]) => question);

            setTopQuestions(sorted);
            return;
          }
        } catch (e) {
          // fall back below
        }
      }
      // Backward compatible: single TOP_QUESTION
      const top = await AsyncStorage.getItem(`TOP_QUESTION_${user.email}`);
      if (top) setTopQuestions([top]);
    };
    init();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.BLACK_BG,
        paddingHorizontal: 24,
        paddingTop: 160,
      }}
    >
      {/* 메뉴 버튼 */}
      <Pressable
        onPress={() => setDrawerOpen(true)}
        style={{ position: 'absolute', top: 60, left: 24, zIndex: 10 }}
      >
        <Text style={{ color: COLORS.WHITE_TEXT, fontSize: 24 }}>☰</Text>
      </Pressable>

      {/* 사이드바 */}
      {drawerOpen && (
        <SideDrawer onClose={() => setDrawerOpen(false)} />
      )}
      {/* background decoration */}
      <View
        style={{
          position: 'absolute',
          top: -100,
          right: -120,
          width: 280,
          height: 280,
          borderRadius: 140,
          backgroundColor: 'rgba(34,197,94,0.18)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: -140,
          left: -120,
          width: 320,
          height: 320,
          borderRadius: 160,
          backgroundColor: 'rgba(34,197,94,0.08)',
        }}
      />

      {/* 인사 */}
      <Pressable onPress={() => router.push(`/profile/${userName}`)}>
        <Text
          style={{
            color: COLORS.WHITE_TEXT,
            fontSize: 28,
            fontWeight: '800',
            marginBottom: 6,
          }}
        >
          {userName} 안녕??👋
        </Text>
      </Pressable>

      <Text
        style={{
          color: COLORS.GRAY_TEXT,
          fontSize: 14,
          marginBottom: 28,
        }}
      >
        여긴 너만 들어올 수 있는 공간이야
      </Text>

      {/* 투표하러 가기 */}
      <Pressable
        onPress={() => router.push('/(tabs)/vote')}
        style={{
          backgroundColor: '#111',
          borderRadius: 24,
          padding: 24,
          marginBottom: 32,
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.08)',
        }}
      >
        <Text
          style={{
            color: COLORS.LIME_MAIN,
            fontSize: 18,
            fontWeight: '800',
            marginBottom: 6,
          }}
        >
          투표하러 가기 →
        </Text>
        <Text
          style={{
            color: COLORS.GRAY_TEXT,
            fontSize: 13,
          }}
        >
          오늘 누가 주인공일지 궁금하지 않아?
        </Text>
      </Pressable>

      {userName === '라정솔' && (
        <Pressable
          onPress={() => router.push('/admin')}
          style={{
            backgroundColor: '#0f0f0f',
            borderRadius: 20,
            padding: 20,
            marginBottom: 32,
            borderWidth: 1,
            borderColor: COLORS.LIME_MAIN,
          }}
        >
          <Text style={{ color: COLORS.LIME_MAIN, fontSize: 16, fontWeight: '800', marginBottom: 4 }}>
            Admin
          </Text>
          <Text style={{ color: COLORS.GRAY_TEXT, fontSize: 13 }}>
            관리자 전용 대시보드
          </Text>
        </Pressable>
      )}

      {/* 받은 투표 섹션 */}
      <View>
        <Text
          style={{
            color: COLORS.WHITE_TEXT,
            fontSize: 18,
            fontWeight: '700',
            marginBottom: 12,
          }}
        >
          내가 많이 찍힌 질문 TOP 3
        </Text>

        {/* 아직 데이터 없음 */}
        <View
          style={{
            backgroundColor: '#111',
            borderRadius: 20,
            padding: 20,
          }}
        >
          {topQuestions.length > 0 ? (
            <>
              {topQuestions.slice(0, 3).map((q, idx) => (
                <View
                  key={`${q}-${idx}`}
                  style={{
                    marginTop: idx === 0 ? 0 : 14,
                    paddingTop: idx === 0 ? 0 : 14,
                    borderTopWidth: idx === 0 ? 0 : 1,
                    borderTopColor: 'rgba(255,255,255,0.08)',
                  }}
                >
                  <Text style={{ color: COLORS.WHITE_TEXT, fontSize: 15, lineHeight: 22 }}>
                    {q}
                  </Text>
                  {userEmail && (
                    <EmojiReactionRow
                      questionId={q}
                      userId={userEmail}
                      readOnly
                    />
                  )}
                  
                </View>
              ))}
            </>
          ) : (
            <Text style={{ color: COLORS.GRAY_TEXT, fontSize: 14 }}>
              아직 아무도 안 찍었어…{'\n'}근데 그게 뭐 어때 🥺
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}