
import commonStyles from "@/styles/common";
import { Button, FlatList, Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function HomeScreen() {


  const DATA = [
    { id: '1', name: 'Alice' },
    { id: '2', name: 'Bob' },
    { id: '3', name: 'Charlie' },
    { id: '4', name: 'David' },
    { id: '5', name: 'Eve' },
    { id: '6', name: 'Eve' },
    { id: '7', name: 'Eve' },
    { id: '8', name: 'Eve' },
    { id: '9', name: 'Eve' },
    { id: '10', name: 'Eve' },
  ];

  return (
    <SafeAreaView
      style={commonStyles.container}
    >
      <View>
        <Text style={commonStyles.textPrimary}>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium possimus, omnis, molestiae ut magnam eveniet deserunt qui ducimus illum repellendus ea enim esse! Numquam nostrum, rerum sit id voluptas odit?
        </Text>
      </View>
      <View>
        <Text>Chào mứng đến với react native</Text>
      </View>

      <View>
        <Text
          style={commonStyles.textPrimary}
        >
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium possimus, omnis, molestiae ut magnam eveniet deserunt qui ducimus illum repellendus ea enim esse! Numquam nostrum, rerum sit id voluptas odit?
        </Text>
      </View>


      <View>
        <TouchableOpacity onPress={() => alert("Button clicked")} style={{
          padding: 15, backgroundColor: '#66a8eeff', borderRadius: 8
        }}>
          <Text style={{ color: 'white', fontSize: 18, textAlign: 'center' }}>
            Nhấn tôi
          </Text>
        </TouchableOpacity>
      </View>

      <View>
        <Button title="Click me" onPress={() => alert("Button clicked")} />
      </View>


      <View>
        <Pressable
          onPress={() => alert("Thông báo")}
          style={({ pressed }) => [ // pressed là một props được truyền vào khi người dùng nhấn vào button
            {
              backgroundColor: pressed ? '#3a8bd7' : '#66a8eeff',
              padding: 15,
              borderRadius: 8,
            },
          ]}
        >
          <Text style={{ color: 'white', fontSize: 18, textAlign: 'center' }}>
            Press Me
          </Text>
        </Pressable>
      </View>


      <View>
        <ScrollView
          horizontal
          style={{
            height: 200,
            backgroundColor: 'gray',
          }}>
          <Text>Một số dòng văn bản để scroll</Text>
          <Text>Một số dòng văn bản để scroll</Text>
          <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci corrupti omnis totam aut doloribus eligendi, accusamus voluptatibus laboriosam vero consequuntur esse quis eaque dolorem quae quod ad et sed quibusdam!</Text>
          <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci corrupti omnis totam aut doloribus eligendi, accusamus voluptatibus laboriosam vero consequuntur esse quis eaque dolorem quae quod ad et sed quibusdam!</Text>
          <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci corrupti omnis totam aut doloribus eligendi, accusamus voluptatibus laboriosam vero consequuntur esse quis eaque dolorem quae quod ad et sed quibusdam!</Text>

        </ScrollView>
      </View>

      <View>
        <FlatList
          data={DATA}
          renderItem={({item}) =>
            <Text style={{
              padding: 10, fontSize: 18
            }}>
              {item.name}
            </Text>}
          keyExtractor={(item) => item.id}
        />
      </View>
    </SafeAreaView>
  );
}


// style tái sử dụng để tránh việc viết lại code




// View các bạn cứ nhớ như là thẻ div
// Text các bạn cứ nhớ như là thẻ để hiển thị văn bản ra ngoài ui screen
// responsive design

// Về style trong react native thì các bạn cứ nhớ như là thẻ style trong css
// Ví dụ:
// <View style={{ backgroundColor: 'red', width: 100, height: 100 }}>
// <Text style={{ fontSize: 20, color: 'white' }}>Hello</Text>
// </View>

// Về style trong react native thì các bạn cứ nhớ như là thẻ style trong css
// Ví dụ:
// <View style={{ backgroundColor: 'red', width: 100, height: 100 }}>
// <Text style={{ fontSize: 20, color: 'white' }}>Hello</Text>
// </View>