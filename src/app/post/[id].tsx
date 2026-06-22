import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { ComponentProps, memo, useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { formatCount } from "../../lib/format";
import { useBookmarksStore } from "../../store/bookmarks-store";
import { Post } from "../../types";

type IconName = ComponentProps<typeof Ionicons>["name"];

function Stat({ icon, value }: { icon: IconName; value: string }) {
  return (
    <View className="flex-row items-center" style={{ gap: 5 }}>
      <Ionicons name={icon} size={16} color="#6b7280" />
      <Text className="text-sm text-gray-500">{value}</Text>
    </View>
  );
}

function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [post, setPost] = useState<Post | null>(null);
  useEffect(() => {
    fetch(`https://dummyjson.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPost({
          id: data.id,
          title: data.title,
          body: data.body,
          tags: data.tags,
          likes: data.reactions?.likes ?? 0,
          dislikes: data.reactions?.dislikes ?? 0,
          views: data.views ?? 0,
          userId: data.userId,
        });
      });
  }, []);

  const ids = useBookmarksStore((state) => state.ids);
  const toggle = useBookmarksStore((state) => state.toggle);

  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(seconds + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!post) {
    return null;
  }
  console.log(seconds, "-=====");
  const bookmarked = ids.includes(post.id);

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-4">
        <Text className="text-2xl font-bold text-gray-900 leading-8">
          {post.title}
        </Text>
        <Text className="text-sm text-gray-400 mt-1">
          by user #{post.userId}
        </Text>

        <View className="flex-row flex-wrap mt-3" style={{ gap: 6 }}>
          {post.tags.map((tag) => (
            <View key={tag} className="px-2 py-0.5 rounded-md bg-gray-100">
              <Text className="text-xs text-gray-500">#{tag}</Text>
            </View>
          ))}
        </View>

        <Text className="text-base text-gray-800 leading-7 mt-4">
          {post.body}
        </Text>

        <View
          className="flex-row items-center mt-5 pt-4 border-t border-gray-100"
          style={{ gap: 20 }}
        >
          <Stat icon="thumbs-up-outline" value={formatCount(post.likes)} />
          <Stat icon="thumbs-down-outline" value={formatCount(post.dislikes)} />
          <Stat icon="eye-outline" value={`${formatCount(post.views)} views`} />
        </View>

        <Text className="text-xs text-gray-400 mt-4">
          You've been reading for {seconds}
        </Text>

        <Pressable
          onPress={() => toggle(post.id)}
          className={`flex-row items-center justify-center mt-6 rounded-full py-3.5 active:opacity-80 ${
            bookmarked ? "bg-amber-500" : "bg-blue-500"
          }`}
          style={{ gap: 8 }}
        >
          <Ionicons
            name={bookmarked ? "bookmark" : "bookmark-outline"}
            size={18}
            color="white"
          />
          <Text className="text-white font-semibold">
            {bookmarked ? "Bookmarked" : "Bookmark"}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

export default memo(PostDetailScreen);
