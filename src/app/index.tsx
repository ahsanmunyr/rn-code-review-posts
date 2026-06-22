import { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Post } from "../types";
import { useBookmarksStore } from "../store/bookmarks-store";
import { PostRow } from "../components/post-row";
import { FilterChips, Filter } from "../components/filter-chips";

const PAGE_SIZE = 4;

export default function PostsScreen() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(0);
  const bookmarkIds = useBookmarksStore((state) => state.ids);

  useEffect(() => {
    fetch(`https://dummyjson.com/posts?limit=${PAGE_SIZE}&skip=${page * PAGE_SIZE}`)
      .then((res) => res.json())
      .then((json) => {
        const items = json.posts.map((post: any) => ({
          id: post.id,
          title: post.title,
          body: post.body,
          tags: post.tags,
          likes: post.reactions?.likes ?? 0,
          dislikes: post.reactions?.dislikes ?? 0,
          views: post.views ?? 0,
          userId: post.userId,
        }));
        setPosts(items);
      });
  }, [page]);

  const goNext = useCallback(() => {
    setPage(page + 1);
  }, []);

  const goPrev = useCallback(() => {
    setPage(page - 1);
  }, []);

  const visible = posts.filter((post) => {
    const matchesFilter = filter === "all" || bookmarkIds.includes(post.id);
    const matchesQuery = post.title.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-4 pt-3 pb-1">
        <View className="flex-row items-center bg-gray-100 rounded-xl px-3 py-2.5">
          <Ionicons name="search" size={18} color="#9ca3af" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search posts"
            placeholderTextColor="#9ca3af"
            className="flex-1 ml-2 text-base text-gray-900"
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery("")} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color="#9ca3af" />
            </Pressable>
          ) : null}
        </View>
      </View>

      <FilterChips value={filter} onChange={setFilter} />

      <FlatList
        data={visible}
        scrollEnabled={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <PostRow item={item} onPress={(id) => router.push(`/post/${id}`)} />
        )}
      />

      <View className="flex-row items-center justify-between w-full px-4 py-6">
        <Pressable
          onPress={goPrev}
          hitSlop={6}
          className="flex-row items-center px-4 py-2.5 rounded-full bg-gray-100 active:opacity-70"
        >
          <Ionicons name="chevron-back" size={16} color="#374151" />
          <Text className="text-gray-700 font-medium ml-1">Prev</Text>
        </Pressable>

        <Text className="text-sm text-gray-500 font-medium">Page {page + 1}</Text>

        <Pressable
          onPress={goNext}
          hitSlop={6}
          className="flex-row items-center px-4 py-2.5 rounded-full bg-gray-100 active:opacity-70"
        >
          <Text className="text-gray-700 font-medium mr-1">Next</Text>
          <Ionicons name="chevron-forward" size={16} color="#374151" />
        </Pressable>
      </View>
    </ScrollView>
  );
}
