import React, { useEffect } from 'react'
import { View ,StyleSheet, Text, TouchableOpacity} from 'react-native'
import SplashSvg from '../Components/SplashSvg'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../types/navigation';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const SplashScreen = () => {
   const navigation = useNavigation<NavigationProp>();
  useEffect (() => {
    const timer = setTimeout(() => {
       navigation.replace('WellcomeScreen');
    }, 2000)
    return() => clearTimeout(timer);
  }, [navigation])
  return (
  <View style={styles.topContainer}>
   <View style={styles.logo}>
     <SplashSvg/>
   </View>
  </View>
  )
}

export default SplashScreen


const styles = StyleSheet.create({
  topContainer : {
  flex : 1,
  backgroundColor : '#F08080',
  position : 'relative',
  },

     logo : {
     alignItems : 'center',
     marginTop : 280
    },
 
})
