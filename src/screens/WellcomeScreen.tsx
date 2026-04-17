import React from 'react'
import { View ,StyleSheet, Text, TouchableOpacity} from 'react-native'
import GiftySvg from '../Components/GiftySvg'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../types/navigation';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
const WellcomeScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  

 
  return (
  <View style={styles.topContainer}>
   <View style={styles.logo}>
     <GiftySvg/>
   </View>
   <View  style={styles.Btncontainer}>
    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
      <View style={styles.sigInBtn}>
        <Text style={{color : 'white'}}>Sig In</Text>
      </View>
    </TouchableOpacity>

     <TouchableOpacity  onPress={() => navigation.navigate('SignUp')}>
      <View style={styles.sigUpBtn}>
        <Text style={{color : '#F08080'}}>Sig Up</Text>
      </View>
    </TouchableOpacity>
   </View>
   
  
  </View>
  )
}

export default WellcomeScreen


const styles = StyleSheet.create({
  topContainer : {
  flex : 1,
  backgroundColor : 'white',
  position : 'relative',
  },

     logo : {
     alignItems : 'center',
     marginTop : 280
    },
  Btncontainer : {
   marginHorizontal : 20,
   position : 'absolute',
    bottom : 80,
     right : 0,
     left : 0,


  },
    sigInBtn : {
      backgroundColor : '#F08080',
  
      width : '100%' ,
      height :50,
      color : 'white' ,
      borderRadius : 12,
      justifyContent : 'center',
      alignItems : 'center',
      marginBottom : 20
    },

     sigUpBtn : {
      backgroundColor : '#ffffffff',
      borderColor :  '#F08080',
      borderWidth  : 1,
      width : '100%' ,
      height :50,
      color : 'white' ,
      borderRadius : 12,
      justifyContent : 'center',
      alignItems : 'center',
    }
})