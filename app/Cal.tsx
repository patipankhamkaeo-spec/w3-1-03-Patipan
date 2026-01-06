import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
export default function Cal() {
    const router = useRouter()
    const [side, setside] = useState(0)
    const [area, setarea] = useState(0)
    function CalArea() {
        var result = side * side
        setarea(result)
    }
    return (
        <SafeAreaView style={{backgroundColor : "lightgray"}}>
              <View style={{width : "100%", height : "100%" , justifyContent : "center" , alignContent : "center"  }}>          
                  <Button title='ไปอีกกกกกก!!!!!!'onPress={() => router.navigate("/Cal2")}/>
              </View>
            </SafeAreaView>
    )
}