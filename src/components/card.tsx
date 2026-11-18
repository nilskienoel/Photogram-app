import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
} from "lucide-react-native";
import { Image, ImageSourcePropType, Text, View } from "react-native";

export type Post = {
  id: string;
  username: string;
  avatar: ImageSourcePropType;
  image?: ImageSourcePropType; 
  text: string;
  likes: number;
  comments: number;
  time: string;
};

export default function Card({ post }: { post: Post }) {
  return (
    <View className="mb-5 bg-white">
      {/* style={{maxWidth: 900, margin: 'auto'}} */}
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-3">
        <View className="flex-row items-center gap-3">
          <Image
            source={post.avatar}
            style={{ width: 30, height: 30, aspectRatio: 1 }}
            className="bg-field rounded-full"
          />
          <Text className="text-sm font-medium text-ink">{post.username}</Text>
        </View>
        <MoreHorizontal size={20} color="#111827" />
      </View>

      {/* Image (only if the post has one) */}
      {post.image ? (
        <Image
          source={post.image}
          style={{ width: "100%", height: 500, aspectRatio: 1 }}
          className="bg-field"
          resizeMode="cover"
        />
      ) : null}

      {/* Action icons */}
      <View className="flex-row items-center justify-between px-4 pt-3">
        <View className="flex-row items-center gap-4">
          <Heart size={26} color="#111827" />
          <MessageCircle size={26} color="#111827" />
          <Send size={24} color="#111827" />
        </View>
        <Bookmark size={24} color="#111827" />
      </View>

      {/* Likes, caption, comments, and time */}
      <View className="px-4 pt-2">
        <Text className="text-sm font-medium text-ink">{post.likes} likes</Text>
        <Text className="mt-1 text-sm text-ink">
          <Text className="font-medium">{post.username} </Text> {post.text}
        </Text>
        <Text className="mt-1 text-sm text-muted">
          View all {post.comments} comments
        </Text>
        <Text className="mt-1 text-xs text-muted">{post.time}</Text>
      </View>
    </View>
  );
}
