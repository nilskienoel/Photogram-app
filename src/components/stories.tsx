import { FlatList, Image, Text, View } from 'react-native'

const STORIES = [
  { id: '1', name: 'Your Story', avatar: require("@/assets/post/Profilepic.jpg") },
  { id: '2', name: 'Chad', avatar: require("@/assets/post/Profile11.jpg") },
  { id: '3', name: 'Dodoy', avatar: require("@/assets/post/Profile9.jpg") },
  { id: '4', name: 'Renz', avatar: require("@/assets/post/Profile15.jpg") },
  { id: '5', name: 'Sander', avatar: require("@/assets/post/Profile13.jpg") },
  { id: '6', name: 'Abayh', avatar: require("@/assets/post/Profile12.jpg") },
]

export default function Stories() {
  return (
    <FlatList
      data={STORIES}
      keyExtractor={(s) => s.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12, gap: 14 }}
      renderItem={({ item }) => (
        <View className='items-center w-[72px]'>
          <View className='w-[72px] h-[72px] rounded-full border-2 border-orange-500 items-center justify-center'>
            <Image
              source={item.avatar}
              className='w-[62px] h-[62px] rounded-full bg-field'
            />
          </View>
          <Text className='mt-1 text-xs text-ink' numberOfLines={1}>
            {item.name}
          </Text>
        </View>
      )}
    />
  )
}