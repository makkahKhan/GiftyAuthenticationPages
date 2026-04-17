

import React from 'react'
import { View , Text,TextInput, StyleSheet } from 'react-native'

const SignIn = () => {
  return (
 <View style={styles.pageBg}>
   <View style={styles.pagePadding}>
     <View style={styles.logoArea}>
  <Text>InstaLogo</Text>
 </View> 
 <View style={styles.inputBox}>
    <TextInput placeholder='username,email or mobile number' placeholderTextColor={'#A0A0A0'} style={{ marginStart: 10, color: 'black' }} />
 </View>
  <View style={styles.inputBox}>
    <TextInput placeholder='Password' placeholderTextColor={'#A0A0A0'} style={{ marginStart: 10, color: 'black' }} />
 </View>
  <View style={styles.loginBtn} >
   <Text style={styles.loginText}>Log in</Text>
 </View>
    <Text style={styles.forgetText}>Forgot password?</Text>
 
    </View> 

 </View>
  )
}

export default SignIn

const styles = StyleSheet.create({

    pageBg :{
        flex : 1,
        backgroundColor : '#302f36',
      
    },
    pagePadding :{
     marginHorizontal : 15,
    },
     inputBox: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    height: 60,
    marginTop: 15,
    borderRadius : 16,
    padding: 4,
    backgroundColor: "#F9F9F9",

  },
  LoginText : {

  },
  forgetText : {
  textAlign : 'center',
  fontSize  : 20,
  alignItems : 'center',
  justifyContent : 'center',
  color : 'white'
  },
logoArea : {
   marginVertical : 20,
   textAlign : 'center'
  },
  loginText : {
  textAlign : 'center',
  fontSize  : 20,
  alignItems : 'center',
  justifyContent : 'center',
  color : 'white'


  },
  loginBtn :{
    backgroundColor : '#2510e4',
    borderRadius : 20,
  
    height : 50,
    marginVertical : 15,

  }


})
