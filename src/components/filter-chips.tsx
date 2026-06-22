import { Pressable, Text, View } from "react-native";

export type Filter = "all" | "bookmarked";

const OPTIONS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "bookmarked", label: "Bookmarked" },
];

export function FilterChips({
  value,
  onChange,
}: {
  value: Filter;
  onChange: (filter: Filter) => void;
}) {
  return (
    <View className="flex-row px-4 py-3" style={{ gap: 8 }}>
      {OPTIONS.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            className={`px-4 py-1.5 rounded-full ${active ? "bg-blue-500" : "bg-gray-100"}`}
          >
            <Text className={active ? "text-white font-medium" : "text-gray-700"}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
