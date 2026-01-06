import { View, Text, Button ,TextInput} from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
export default function app() {
    const router = useRouter()
  return (
    <SafeAreaView style={{backgroundColor : "lightgray"}}>
      <View style={{width : "100%", height : "100%" , justifyContent : "center" , alignContent : "center"  }}>
       
          <Button title='หน้าต่อไป'onPress={() => router.navigate("/Cal")}/>
       
         
      </View>
     
    </SafeAreaView>
  )
}