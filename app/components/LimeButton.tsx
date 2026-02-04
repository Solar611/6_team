import { COLORS } from '@/theme/_theme';
import { Pressable, Text } from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
};

export default function LimeButton({ title, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: COLORS.LIME_MAIN,
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: 'center',
        transform: [{ scale: pressed ? 0.97 : 1 }],
        shadowColor: COLORS.LIME_MAIN,
        shadowOpacity: 0.35,
        shadowRadius: 14,
      })}
    >
      <Text
        style={{
          color: COLORS.BLACK_BG,
          fontSize: 16,
          fontWeight: '700',
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}