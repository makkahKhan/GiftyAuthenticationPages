import React, { useEffect, useRef, useState } from 'react'
import { Text, TouchableOpacity, View, TextInput, StyleSheet, FlatList, Alert, Dimensions, Animated } from 'react-native'
import AntDesign from 'react-native-vector-icons/AntDesign'
import GiftySvg from '../Components/GiftySvg'
import { UseAppNavigation } from '../hooks/UseNavigation'
import { ApiServices } from '../services/ApiServices'
import { VerifyOtpRequest } from '../types/DataInterface'
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/Store';
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../types/navigation'
const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const SignUpOTP = () => {

  const registrationData = useSelector((state: RootState) => state.auth.registrationData);
  const numDigits = 6;
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [codes, setCodes] = useState<string[]>(Array(numDigits).fill(''));
  const inputsRef = Array.from({ length: numDigits }, () => React.createRef<TextInput>());
  const [showInvalidOTP, setShowInvalidOTP] = useState(false);
  const sheetAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const isVerifyDisabled = !codes.every(code => code !== '');


  const handleResendOtp = async () => {
    if (!registrationData) {
      return;
    }

    try {
      // Call the API again with the same data
      const body = await ApiServices.handleSubmission(registrationData);

      if (body?.Success) {
        setSecondsLeft(60);
        setCanResend(false);
        setCodes(Array(numDigits).fill(''));
        inputsRef[0].current?.focus();
        Alert.alert('OTP sent again');
      } else {
        Alert.alert('Error', body.error || 'Could not resend OTP');
      }
    } catch (err) {
      console.warn('Resend error:', err);
      Alert.alert('Error', 'Network/server error — please try again.');
    }
  };

  const navigation = UseAppNavigation();
  const handleChange = (text: string, idx: number) => {
    if (!/^[0-9]?$/.test(text)) return;

    const newCodes = [...codes];
    newCodes[idx] = text;
    setCodes(newCodes);

    if (text && idx < numDigits - 1) {
      inputsRef[idx + 1].current?.focus();
    }
  };

  const handleKeyPress = (e: any, idx: number) => {
    if (e.nativeEvent.key === 'Backspace' && codes[idx] === '' && idx > 0) {
      inputsRef[idx - 1].current?.focus();
    }
  };

  useEffect(() => {
    if (secondsLeft === 0) {
      setCanResend(true);
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);


  const handleVerify = async () => {
    const otp = codes.join('');
    if (otp.length !== numDigits) {
      Alert.alert('Invalid OTP', 'Please enter all digits');
      return;
    } if (!registrationData) {
      Alert.alert('Error', 'Missing registration data');
      return;
    } const payload: VerifyOtpRequest = {
      OTP: otp,
      Email: registrationData.Email,
      PhoneNo: registrationData.Phone,
    };
    try {
      const res = await ApiServices.OTPvarification(payload);
      if (res.Success) {
        navigation.navigate('HomeScreen');
      }
    }
    catch (error) {
      console.error('invalid OTP', error);
      setShowInvalidOTP(true);
      Animated.timing(sheetAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        setTimeout(() => {
          setShowInvalidOTP(false);
        }, 3000);
      });
    }
  };



  return (
    <View style={styles.container}>


      <View style={styles.mainContainer}>
        <View style={styles.logo}>
          <GiftySvg />
        </View>
        <View>
          <Text style={styles.sigInText}>
            Enter the 6-digit code which is sent
            to your email and phone number
          </Text>
        </View>


        <View style={styles.boxContainer}>
          {codes.map((digit, idx) => (
            <View key={idx} style={styles.inputBox}>
              <TextInput
                ref={inputsRef[idx]}
                style={styles.inputText}
                keyboardType="numeric"
                maxLength={1}
                value={digit}
                onChangeText={text => handleChange(text, idx)}
                onKeyPress={e => handleKeyPress(e, idx)}
              />
            </View>
          ))}
        </View>

        <View>
          <Text style={{ color: '#6d6d6dff', fontSize: 16, fontWeight: 400, textAlign: 'center', lineHeight: 26, marginTop: 15 }}>
            Haven’t received code yet? Wait for <Text style={{ color: '#F08080' }}>
              {secondsLeft > 0 ? (
                <Text style={{ color: '#F08080' }}>
                  0:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}
                </Text>
              ) : (
                <TouchableOpacity
                  onPress={handleResendOtp}>
                  <Text
                    style={{
                      color: '#F08080',
                      textDecorationLine: 'underline',
                      fontWeight: '500',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginTop: 10,

                    }}
                  >
                    Resend
                  </Text>
                </TouchableOpacity>
              )}

            </Text>
          </Text>
        </View>

        <TouchableOpacity onPress={() => handleVerify()} disabled={isVerifyDisabled}>
          <View style={[styles.verifyBtn, isVerifyDisabled && { opacity: 0.5 }]}>
            <Text style={{ color: 'white' }}>
              Verify
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      {showInvalidOTP && (
        <View style={styles.otpBtn}>
          <Text style={{ color: '#F08080' }}>OTP Invalid or Expired</Text>
        </View>
      )}

    </View>

  )
}



export default SignUpOTP;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    position: 'relative',
  },
  mainContainer:
  {
    marginVertical: 50,
    marginHorizontal: 20
  },
  logo:
  {
    justifyContent:
      'center', alignItems: 'center',
    marginBottom: 0
  },
  sigInText: {
    fontWeight: 500,
    color: 'black',
    marginBottom: 10,
    fontSize: 20
  },
  infoText: {
    color: '#5f5f5fff',
    marginBottom: 10,
    fontSize: 18
  },
  inputContainer:
    { marginTop: 10, },
  boxContainer:
  {
    flexDirection: 'row',
    width: '100%',
    gap: 5
  },
inputBox:
  {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    width: 53,
    height: 55,
    marginTop: 15,
    padding: 4,
    borderColor: '#EEEEEE',
    borderWidth: 1,
    borderRadius: 12,
    textAlign: 'center'
  },
  verifyBtn:
  {
    backgroundColor: '#F08080',
    width: '100%',
    height: 50,
    color: 'white',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40
  },
  inputText:
  {
    color: '#000000',
    fontSize: 15,
    textAlign: 'center',
    width: '100%',
    padding: 0,
    margin: 0
  },
  otpBtn:
  {
    backgroundColor: '#FF00001A',
    color: '#F08080',
    width: 345,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
    position: 'absolute',
    bottom: 50,
    marginHorizontal: 20
  }
})
