
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react'
import SignUp from '../screens/SignUp'
import Login from '../screens/Login';
import WellcomeScreen from '../screens/WellcomeScreen';
import { RootStackParamList } from '../types/navigation';
import SplashScreen from '../screens/SplashScreen';
import OTP from '../screens/SignUpOTP';
import HomeScreen from '../screens/HomeScreen';
import SignInOTP from '../screens/SignInOTP';
import SignUpOTP from '../screens/SignUpOTP';
import SignIn from '../screens/SignIn';
const Stack = createNativeStackNavigator<RootStackParamList>();
const RootStack = () => {
  return (
   <Stack.Navigator 
   initialRouteName='SignIn'
   screenOptions={{ headerShown : false}}>
      <Stack.Screen  name= 'SignIn' component={SignIn}/>
    <Stack.Screen name='SplashScreen' component={SplashScreen}/>
   <Stack.Screen name="WellcomeScreen" component={WellcomeScreen} />
   <Stack.Screen name="SignUp" component={SignUp} />
   <Stack.Screen name="Login" component={Login} />
  <Stack.Screen  name='SignInOTP' component={SignInOTP}/>
  <Stack.Screen  name= 'SignUpOTP' component={SignUpOTP}/>
  <Stack.Screen  name='HomeScreen' component={HomeScreen}/>



   </Stack.Navigator>
  )
}

export default RootStack

