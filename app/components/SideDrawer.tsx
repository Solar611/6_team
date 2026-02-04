import { COLORS } from '@/theme/_theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

interface Props {
  onClose: () => void;
}

export default function SideDrawer({ onClose }: Props) {
  const router = useRouter();

  const Item = ({ label, onPress }: { label: string; onPress: () => void }) => (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 18,
      }}
    >
      <Text
        style={{
          color: COLORS.WHITE_TEXT,
          fontSize: 17,
          fontWeight: '600',
        }}
      >
        {label}
      </Text>
    </Pressable>
  );

  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.6)', // 배경 가림
        zIndex: 999,
      }}
    >
      {/* backdrop: tap to close */}
      <Pressable
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        onPress={onClose}
      />

      {/* drawer */}
      <View
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 180,
          height: '100%',
          backgroundColor: '#000', // 완전 불투명
          paddingTop: 72,
          paddingHorizontal: 28,
        }}
      >
      {/* Header */}
      <Text
        style={{
          color: COLORS.LIME_MAIN,
          fontSize: 20,
          fontWeight: '900',
          marginBottom: 40,
          letterSpacing: 1,
        }}
      >
        PING
      </Text>

      {/* Menu */}
      <View style={{ gap: 4 }}>
        <Item
          label="친구 목록"
          onPress={() => {
            onClose();
            setTimeout(() => router.push('/(tabs)/friends'), 0);
          }}
        />

        <Item
          label="내가 받은 질문"
          onPress={() => {
            onClose();
            setTimeout(() => router.push('/(tabs)/received'), 0);
          }}
        />
      </View>

      {/* Divider */}
      <View
        style={{
          height: 1,
          backgroundColor: 'rgba(255,255,255,0.08)',
          marginVertical: 28,
        }}
      />

      {/* Logout */}
      <Pressable
        onPress={async () => {
          await AsyncStorage.removeItem('USER');
          onClose();
          router.replace('/');
        }}
      >
        <Text
          style={{
            color: '#ff6b6b',
            fontSize: 15,
            fontWeight: '600',
          }}
        >
          로그아웃
        </Text>
      </Pressable>
      </View>
    </View>
  );
}