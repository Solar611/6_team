import { COLORS } from '@/theme/_theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Pressable, Text } from 'react-native';
interface Props {
  friends?: string[]; // optional
}

export default function FriendList({ friends = [] }: Props) {
  const router = useRouter();
  const [list, setList] = useState<string[]>([]);

  useEffect(() => {
    const load = async () => {
      // base friend list (temporary MVP)
      const BASE_FRIENDS = [
        '고우혁','김정우','안혜빈','이성원','전수복',
        '김정섭','석영민','조정민','진민성','김채연',
        '류동균','문치호','정진희','최낙원','김승기',
        '마재민','이태호','장혁준','김민우','김한샘',
        '이유희','장예진','라정솔','안유빈','윤태빈',
        '임효선','이현수','이연아','김민지',
      ];

      let finalList = friends.length > 0 ? friends : BASE_FRIENDS;

      // exclude myself
      let me: string | null = null;

      try {
        const raw = await AsyncStorage.getItem('USER');
        if (raw) {
          const parsed = JSON.parse(raw);
          me = parsed?.name ?? null;
        }
      } catch (e) {
        console.log('USER parse failed', e);
      }

      if (me) {
        finalList = finalList.filter(n => n !== me);
      }

      setList(finalList);
    };

    load();
  }, [friends]);

  if (list.length === 0) {
    return (
      <Text style={{ color: COLORS.GRAY_TEXT }}>
        아직 친구가 없어 🥲
      </Text>
    );
  }

  return (
    <FlatList
      data={list}
      keyExtractor={(name) => name}
      renderItem={({ item: name }) => (
        <Pressable
          onPress={() => router.push(`/profile/${encodeURIComponent(name)}`)}
          style={{
            paddingVertical: 14,
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(255,255,255,0.08)',
          }}
        >
          <Text style={{ color: COLORS.WHITE_TEXT, fontSize: 16 }}>
            {name}
          </Text>
        </Pressable>
      )}
      initialNumToRender={10}
      windowSize={5}
      removeClippedSubviews={false}
    />
  );
}