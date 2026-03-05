import commonStyles from "@/styles/common";
import settingStylesScreen from "@/styles/setting";
import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function TabTwoScreen() {

  const [textInput, setTextInput] = useState("");

  console.log(textInput);

  return (
    <SafeAreaView
      style={[commonStyles.container, settingStylesScreen.BackgroundMain]}
    >
      <View style={commonStyles.columnPrimary}>
        <View>
          <Text style={commonStyles.textPrimary}>
            Đây là màn hình settings
          </Text>
        </View>

        <View>
          <TextInput
            onChangeText={(text) => setTextInput(text)}
            value={textInput}
            style={settingStylesScreen.inputMain} placeholder="Nhập tên của bạn" />
        </View>

        <View>
          <TextInput
            style={settingStylesScreen.inputMain}
            placeholder="Age"
            keyboardType="numeric"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

