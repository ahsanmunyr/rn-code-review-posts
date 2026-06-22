import { ComponentProps } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Post } from "../types";
import { useBookmarksStore } from "../store/bookmarks-store";
import { formatCount } from "../lib/format";

type IconName = ComponentProps<typeof Ionicons>["name"];

function Stat({ icon, value }: { icon: IconName; value: string }) {
  return (
    <View className="flex-row items-center" style={{ gap: 4 }}>
      <Ionicons name={icon} size={13} color="#9ca3af" />
      <Text className="text-xs text-gray-400">{value}</Text>
    </View>
  );
}

export function PostRow({
  item,
  onPress,
}: {
  item: Post;
  onPress: (id: number) => void;
}) {
  const { ids } = useBookmarksStore();
  const bookmarked = ids.includes(item.id);
  const toggle = useBookmarksStore((state) => state.toggle);

  return (
    <Pressable
      onPress={() => onPress(item.id)}
      className="px-4 py-4 border-b border-gray-100 active:bg-gray-50"
    >
      <View className="flex-row items-start">
        <View className="flex-1 pr-3">
          <Text className="text-[15px] font-semibold text-gray-900" numberOfLines={1}>
            {item.title}
          </Text>
          <Text numberOfLines={2} className="text-sm text-gray-500 mt-1 leading-5">
            {item.body}
          </Text>

          <View className="flex-row flex-wrap mt-2.5" style={{ gap: 6 }}>
            {item.tags.map((tag) => (
              <View key={tag} className="px-2 py-0.5 rounded-md bg-gray-100">
                <Text className="text-xs text-gray-500">#{tag}</Text>
              </View>
            ))}
          </View>

          <View className="flex-row items-center mt-3" style={{ gap: 16 }}>
            <Stat icon="thumbs-up-outline" value={formatCount(item.likes)} />
            <Stat icon="thumbs-down-outline" value={formatCount(item.dislikes)} />
            <Stat icon="eye-outline" value={formatCount(item.views)} />
          </View>
        </View>

        <Pressable onPress={() => toggle(item.id)} hitSlop={10} className="pt-0.5">
          <Ionicons
            name={bookmarked ? "bookmark" : "bookmark-outline"}
            size={22}
            color={bookmarked ? "#f59e0b" : "#d1d5db"}
          />
        </Pressable>
      </View>
    </Pressable>
  );
}
