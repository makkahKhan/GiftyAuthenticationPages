import React from 'react'
import { View ,Text, TouchableOpacity } from 'react-native'
import { UseAppNavigation } from '../hooks/UseNavigation'

const HomeScreen = () => {
  const navigation = UseAppNavigation();
  return (
    <View style={{flex : 1, justifyContent : 'center', alignItems:'center', marginHorizontal : 100,}}><Text style={{fontSize : 14}}>Wellcome to the HomeScreen</Text>
     <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{borderColor : 'pink', borderWidth : 2, width : 150, justifyContent : 'center', alignItems : 'center', marginTop : 10, height : 40}}>
      <Text style={{fontSize : 20}}>Logout</Text>
     </TouchableOpacity>
    </View>
  )
}

export default HomeScreen
