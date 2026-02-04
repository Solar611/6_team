import { COLORS } from '@/theme/_theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

/** 고정 후보 29명 */
const ALL_CANDIDATES = [
  '고우혁', '김정우', '안혜빈', '이성원', '전수복',
  '김정섭', '석영민', '조정민', '진민성', '김채연',
  '류동균', '문치호', '정진희', '최낙원', '김승기',
  '마재민', '이태호', '장혁준', '김민우', '김한샘',
  '이유희', '장예진', '라정솔', '안유빈', '윤태빈',
  '임효선', '이현수', '이연아', '김민지',
];

/** 50 데이터/기술 관련 임시 질문 */
const QUESTION_POOL = [
  '같이 데이터 프로젝트 하면 믿음직할 것 같은 사람은?',
  'SQL 짜다 막혔을 때 도움 요청하고 싶은 사람은?',
  '코드 리뷰를 제일 잘 해줄 것 같은 사람은?',
  '발표 자료 맡기면 안심되는 사람은?',
  '마감 직전에 제일 침착할 것 같은 사람은?',
  '같이 밤샘 작업해도 덜 힘들 것 같은 사람은?',
  '에러 나도 끝까지 파고들 것 같은 사람은?',
  '기획부터 분석까지 다 해낼 것 같은 사람은?',
  '데이터 감각이 좋다고 느껴지는 사람은?',
  '비즈니스 이해도가 높아 보이는 사람은?',
  '시각화 센스가 좋을 것 같은 사람은?',
  '모델 성능보다 해석을 중시할 것 같은 사람은?',
  '문서 정리를 제일 깔끔하게 할 것 같은 사람은?',
  '협업 툴 사용이 익숙해 보이는 사람은?',
  '질문을 잘 던질 것 같은 사람은?',
  '배우는 속도가 빠를 것 같은 사람은?',
  '새로운 기술에 제일 열려 있을 것 같은 사람은?',
  '혼자서도 프로젝트를 끝낼 수 있을 것 같은 사람은?',
  '리더 역할을 자연스럽게 맡을 것 같은 사람은?',
  '팔로워 역할을 잘해줄 것 같은 사람은?',
  '문제 정의를 잘할 것 같은 사람은?',
  '데이터로 설득을 잘할 것 같은 사람은?',
  '논리적으로 설명을 잘할 것 같은 사람은?',
  '회의에서 핵심만 짚을 것 같은 사람은?',
  '일정 관리가 철저할 것 같은 사람은?',
  '꼼꼼하게 검증할 것 같은 사람은?',
  '실무 투입돼도 바로 적응할 것 같은 사람은?',
  '멘탈 관리가 잘 될 것 같은 사람은?',
  '피드백을 잘 받아들일 것 같은 사람은?',
  '피드백을 잘 줄 것 같은 사람은?',
  '기술 선택을 잘할 것 같은 사람은?',
  '우선순위 정리를 잘할 것 같은 사람은?',
  '실험 설계를 잘할 것 같은 사람은?',
  '데이터 윤리를 잘 지킬 것 같은 사람은?',
  '결과보다 과정을 중시할 것 같은 사람은?',
  '숫자 뒤 맥락을 잘 읽을 것 같은 사람은?',
  '서비스 관점으로 볼 줄 아는 사람은?',
  '커뮤니케이션 비용이 적을 것 같은 사람은?',
  '문제 생기면 공유를 잘할 것 같은 사람은?',
  '혼자 공 들여서 파는 스타일일 것 같은 사람은?',
  '팀 분위기를 안정시켜줄 것 같은 사람은?',
  '배려하면서 일할 것 같은 사람은?',
  '책임감 있게 끝까지 할 것 같은 사람은?',
  '꾸준히 성장할 것 같은 사람은?',
  '데이터 커리어가 오래 갈 것 같은 사람은?',
  '5년 뒤에도 이 업계에 있을 것 같은 사람은?',
  '후배를 잘 챙길 것 같은 사람은?',
  '동료로 오래 함께하고 싶은 사람은?',
  '왠지 믿음이 가는 사람은?',
];

function pickRandomFour(list: string[]) {
  return [...list].sort(() => Math.random() - 0.5).slice(0, 4);
}

function pickFiveQuestions(pool: string[]) {
  return [...pool].sort(() => Math.random() - 0.5).slice(0, 5);
}

async function saveTimelineEvent(
  target: string,
  question: string
) {
  const raw = await AsyncStorage.getItem('TIMELINE_EVENTS');
  const events = raw ? JSON.parse(raw) : [];

  events.push({
    target,
    question,
    createdAt: new Date().toISOString(),
  });

  await AsyncStorage.setItem(
    'TIMELINE_EVENTS',
    JSON.stringify(events)
  );
}

export default function VoteScreen() {
  const router = useRouter();

  const [questions] = useState(() => pickFiveQuestions(QUESTION_POOL));
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, number>>({});
  const [me, setMe] = useState<string | null>(null);

  useEffect(() => {
    const loadMe = async () => {
      const raw = await AsyncStorage.getItem('USER');
      if (raw) {
        const user = JSON.parse(raw);
        setMe(user.name);
      }
    };
    loadMe();
  }, []);

  const candidates = useMemo(
    () => pickRandomFour(ALL_CANDIDATES),
    [questionIndex]
  );

  const progress = ((questionIndex + 1) / questions.length) * 100;

  const handleNext = async () => {
    if (!selected) return;
    await saveTimelineEvent(
      selected,
      questions[questionIndex]
    );
    // ✅ next 결과를 먼저 계산
    const nextResults = {
      ...results,
      [selected]: (results[selected] || 0) + 1,
    };

    // 상태 업데이트
    setResults(nextResults);

    if (questionIndex < questions.length - 1) {
      setSelected(null);
      setQuestionIndex((prev) => prev + 1);
    } else {
      // 누적: 내가 가장 많이 선택된 경우, 해당 질문을 TOP_QUESTIONS에 카운트로 누적
      if (me) {
        const topTarget = Object.entries(nextResults)
          .sort((a, b) => b[1] - a[1])[0]?.[0];

        if (topTarget === me) {
          const questionText = questions[questionIndex];

          const raw = await AsyncStorage.getItem('TOP_QUESTIONS');
          let map: Record<string, number> = {};

          if (raw) {
            try {
              const parsed = JSON.parse(raw);
              if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                map = parsed as Record<string, number>;
              }
            } catch (e) {
              map = {};
            }
          }

          map[questionText] = (map[questionText] || 0) + 1;

          await AsyncStorage.setItem('TOP_QUESTIONS', JSON.stringify(map));

          // backward compatibility (optional): keep the latest single top question too
          await AsyncStorage.setItem('TOP_QUESTION', questionText);
        }
      }

      router.push({
        pathname: '/result',
        params: { results: JSON.stringify(nextResults) },
      });
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.BLACK_BG,
        paddingHorizontal: 24,
        paddingTop: 120,
        paddingBottom: 24,
      }}
    >
      {/* 상단 */}
      <View style={{ marginBottom: 24 }}>
        <Text style={{ color: COLORS.GRAY_TEXT, fontSize: 12 }}>
          {questions.length}개 중 {questionIndex + 1}
        </Text>
        <View
          style={{
            height: 4,
            backgroundColor: '#111',
            borderRadius: 2,
            marginTop: 8,
          }}
        >
          <View
            style={{
              width: `${progress}%`,
              height: 4,
              backgroundColor: COLORS.LIME_MAIN,
              borderRadius: 2,
            }}
          />
        </View>
      </View>

      {/* 질문 */}
      <Text
        style={{
          color: COLORS.WHITE_TEXT,
          fontSize: 22,
          fontWeight: '700',
          marginBottom: 24,
        }}
      >
        {questions[questionIndex]}
      </Text>

      {/* 후보 카드 */}
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
        }}
      >
        {candidates.map((name) => {
          const isSelected = selected === name;
          const isDimmed = selected && !isSelected;

          return (
            <Pressable
              key={name}
              onPress={() => setSelected(name)}
              style={{
                width: '48%',
                height: 140,
                borderRadius: 16,
                marginBottom: 16,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: COLORS.BLACK_CARD,
                borderWidth: isSelected ? 2 : 1,
                borderColor: isSelected
                  ? COLORS.LIME_MAIN
                  : 'rgba(255,255,255,0.1)',
                opacity: isDimmed ? 0.4 : 1,
              }}
            >
              <Text
                style={{
                  color: COLORS.WHITE_TEXT,
                  fontSize: 16,
                  fontWeight: '600',
                }}
              >
                {name}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* 하단 버튼 */}
      <View style={{ marginTop: 'auto' }}>
        <Pressable
          disabled={!selected}
          onPress={handleNext}
          style={{
            height: 56,
            borderRadius: 16,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: selected ? COLORS.LIME_MAIN : '#222',
          }}
        >
          <Text
            style={{
              color: selected ? '#000' : COLORS.GRAY_TEXT,
              fontSize: 16,
              fontWeight: '700',
            }}
          >
            {selected ? '다음 문제' : '이름 선택!'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
