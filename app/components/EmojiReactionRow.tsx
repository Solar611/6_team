import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

const EMOJIS = ['😍', '😂', '🙄', '🥱'] as const;
type Emoji = typeof EMOJIS[number];

interface Props {
  questionId: string;
  userId?: string; // per-user reaction tracking
  readOnly?: boolean;
}

export default function EmojiReactionRow({ questionId, userId, readOnly }: Props) {
  const countsKey = `REACTIONS_${questionId}`; // shared counts per question
  const myKey = userId ? `REACTIONS_MY_${questionId}_${userId}` : null; // per-user choice

  const [counts, setCounts] = useState<Record<Emoji, number>>({
    '😍': 0,
    '😂': 0,
    '🙄': 0,
    '🥱': 0,
  });
  const [myEmoji, setMyEmoji] = useState<Emoji | null>(null);

  useEffect(() => {
    const load = async () => {
      // load shared counts
      const rawCounts = await AsyncStorage.getItem(countsKey);
      if (rawCounts) {
        const data = JSON.parse(rawCounts);
        const nextCounts: Record<Emoji, number> = {
          '😍': 0,
          '😂': 0,
          '🙄': 0,
          '🥱': 0,
        };
        EMOJIS.forEach(e => {
          if (typeof data[e] === 'number') nextCounts[e] = data[e];
        });
        setCounts(nextCounts);
        // legacy fallback (when userId not provided)
        if (!userId && data._my) setMyEmoji(data._my);
      }

      // load my reaction per user
      if (myKey) {
        const rawMy = await AsyncStorage.getItem(myKey);
        if (rawMy) setMyEmoji(rawMy as Emoji);
      }
    };

    load();
  }, [countsKey, myKey, userId]);

  const onPressEmoji = async (emoji: Emoji) => {
    if (readOnly) return;

    const nextCounts = { ...counts };

    if (myEmoji) {
      nextCounts[myEmoji] = Math.max(0, nextCounts[myEmoji] - 1);
    }

    nextCounts[emoji] += 1;
    setCounts(nextCounts);
    setMyEmoji(emoji);

    // save shared counts
    await AsyncStorage.setItem(countsKey, JSON.stringify(nextCounts));

    // save my reaction per user if possible
    if (myKey) {
      await AsyncStorage.setItem(myKey, emoji);
    } else {
      // legacy fallback
      await AsyncStorage.setItem(
        countsKey,
        JSON.stringify({
          ...nextCounts,
          _my: emoji,
        })
      );
    }
  };

  return (
    <View style={{ flexDirection: 'row', gap: 16, marginTop: 12 }}>
      {EMOJIS.map(e => (
        <Pressable key={e} onPress={() => onPressEmoji(e)}>
          <Text style={{ fontSize: 18, opacity: myEmoji === e ? 1 : 0.4 }}>
            {e} {counts[e]}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}