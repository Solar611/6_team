import FriendList from '@/app/components/FriendList';
import { COLORS } from '@/theme/_theme';
import { Text, View } from 'react-native';

export default function FriendsPage() {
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
        친구 목록
      </Text>

      <FriendList />
    </View>
  );
}