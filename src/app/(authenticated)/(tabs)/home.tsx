import Card, { Post } from "@/src/components/card";
import Stories from "@/src/components/stories";
import { Bell } from "lucide-react-native";
import { FlatList, Pressable, Text, View } from "react-native";

const posts: Post[] = [
  {
    id: "1",
    username: "Elbertjoy",
    avatar: require("@/assets/post/Profile1.jpg"),
    image: require("@/assets/post/Profile14.jpg"),
    text: "Ka nindut ligoan sa Ambaka",
    likes: 2803,
    comments: 167,
    time: "7 hours ago",
  },
  {
    id: "2",
    username: "Team Abayh",
    avatar: require("@/assets/post/Profile9.jpg"),
    image: require("@/assets/post/Profile7.jpg"),
    text: "Ampol ng Danao, ka cute gyud nako",
    likes: 1287,
    comments: 94,
    time: "8 hours ago",
  },
  {
    id: "3",
    username: "Jodoy",
    avatar: require("@/assets/post/Profile5.jpg"),
    image: require("@/assets/post/Profile6.jpg"),
    text: "Future Programmer diay hehe",
    likes: 3895,
    comments: 210,
    time: "14 hours ago",
  },
  {
    id: "4",
    username: "elbertjoy",
    avatar: require("@/assets/post/Profile2.jpg"),
    image: require("@/assets/post/Profile8.jpg"),
    text: "Good night self tapad diay mi sa akong babyboy",
    likes: 3895,
    comments: 210,
    time: "14 hours ago",
  },
  {
    id: "5",
    username: "Jodoy",
    avatar: require("@/assets/post/Profile7.jpg"),
    image: require("@/assets/post/Profile12.jpg"),
    text: "Paalot ta guys smile",
    likes: 365,
    comments: 210,
    time: "14 hours ago",
  },
  {
    id: "6",
    username: "Renzboy",
    avatar: require("@/assets/post/Profile15.jpg"),
    image: require("@/assets/post/Profile14.jpg"),
    text: "Good night self tapad diay mi sa akong babyboy",
    likes: 3895,
    comments: 210,
    time: "14 hours ago",
  },
  {
    id: "7",
    username: "Jodoy",
    avatar: require("@/assets/post/Profile13.jpg"),
    image: require("@/assets/post/Profile9.jpg"),
    text: "Good night self tapad diay mi sa akong babyboy",
    likes: 3895,
    comments: 210,
    time: "14 hours ago",
  },
  {
    id: "8",
    username: "beshi",
    avatar: require("@/assets/post/Profile4.jpg"),
    image: require("@/assets/post/Profile3.jpg"),
    text: "Good night self tapad diay mi sa akong babyboy",
    likes: 3895,
    comments: 210,
    time: "14 hours ago",
  },
  {
    id: "9",
    username: "Jodoy",
    avatar: require("@/assets/post/Profile5.jpg"),
    image: require("@/assets/post/Profile13.jpg"),
    text: "Good night self tapad diay mi sa akong babyboy",
    likes: 3895,
    comments: 210,
    time: "14 hours ago",
  },
  {
    id: "10",
    username: "Jodoy",
    avatar: require("@/assets/post/Profile5.jpg"),
    image: require("@/assets/post/Profile2.jpg"),
    text: "Good night self tapad diay mi sa akong babyboy",
    likes: 3895,
    comments: 210,
    time: "14 hours ago",
  },
];

const notificationCount = 12; // replace with real data later

export default function Home() {
  return (
    <View className="flex-1 bg-white">
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Card post={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListHeaderComponent={
          <View>
            <View className="pt-16 pb-2 px-4 flex-row items-center justify-between">
              <Text className="text-2xl font-bold font-inter text-ink">
                Photogram
              </Text>

              <Pressable
                className="w-11 h-11 rounded-full bg-gray-100 items-center justify-center"
                onPress={() => {}}
              >
                <Bell size={24} color="#111827" strokeWidth={2} />

                {notificationCount > 0 && (
                  <View className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-orange-600 items-center justify-center">
                    <Text className="text-[11px] font-bold text-white">
                      {notificationCount > 9 ? "9+" : notificationCount}
                    </Text>
                  </View>
                )}
              </Pressable>
            </View>
            <Stories />
          </View>
        }
      />
    </View>
  );
}