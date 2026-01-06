import { View, Text, Button, TextInput } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import React from 'react'

export default function Cal2() {
    const router = useRouter()
    const [a, seta] = useState(0)
    const [b, setb] = useState(0)
    const [c, setc] = useState(0)
    const [d, setd] = useState(0)
    const [result, setarea] = useState(0)
    function CalArea() {
        var result = a+b+c+d 
        setarea (result)
    }
    return (
        <SafeAreaView style={{backgroundColor : "lightgray" ,flex : 1}}>
            <View style={{width : "100%"}}>
               <Text style={{textAlign : "center" , marginTop : 80 , fontWeight : 900 , fontSize : 45}}>เส้นรอบรูปสี่เหลี่ยมคางหมู</Text> 
            </View>
        <View style={{marginTop : 30}}>
            <View>
            <TextInput style={{ borderWidth: 1, margin: 10 }} placeholder='กรอกขนาดของด้านหน้า'  onChangeText={(a) => seta(Number(a))} />
                </View>
            <View>
            <TextInput style={{ borderWidth: 1, margin: 10 }} placeholder='กรอกขนาดของด้านหลัง'  onChangeText={(b) => setb(Number(b))} />
                </View>
            <View>
            <TextInput style={{ borderWidth: 1, margin: 10 }} placeholder='กรอกขนาดของด้านข้าง1'  onChangeText={(c) => setc(Number(c))} />
                </View>
            <View>
            <TextInput style={{ borderWidth: 1, margin: 10 }} placeholder='กรอกขนาดของด้านข้าง2'  onChangeText={(d) => setd(Number(d))} />
                </View>
                <Text style={{ padding: 20}}>ผลรวม : {result} </Text>
                <View style={{width: "100%" , padding: 10}}>
                    <Button color="red" title='คำนวณ' onPress={() => CalArea()} />
                </View>
                <View style={{width: "100%" , padding: 10}}>
                    <Button title='กลับ' onPress={() => router.navigate("/")} /> 
                </View>
        </View>
            
              
        </SafeAreaView>
    )
}