import { COLORS } from '@/theme/_theme';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, Text } from 'react-native';

const FRIENDS = [
  '고우혁','김정우','안혜빈','이성원','전수복',
  '김정섭','석영민','조정민','진민성','김채연',
  '류동균','문치호','정진희','최낙원','김승기',
  '마재민','이태호','장혁준','김민우','김한샘',
  '이유희','장예진','라정솔','안유빈','윤태빈',
  '임효선','이현수','이연아','김민지',
];

export default function FriendList({ me }: { me: string }) {
  const router = useRouter();

  const list = FRIENDS.filter(name => name !== me);

  return (
    <FlatList
      data={list}
      keyExtractor={(name) => name}
      renderItem={({ item: name }) => (
        <Pressable
          onPress={() =>
            router.push(`/profile/${encodeURIComponent(name)}`)
          }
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
    />
  );
}