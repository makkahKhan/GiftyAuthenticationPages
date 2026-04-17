import React, { useRef, useState } from 'react'
import { Text, TouchableOpacity, View, TextInput, StyleSheet, Alert, Animated, Dimensions } from 'react-native'
import GiftySvg from '../Components/GiftySvg'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { UseAppNavigation } from '../hooks/UseNavigation'
import Svg, { Defs, G, Path, Rect } from 'react-native-svg'
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/Store';
import { ApiServices } from '../services/ApiServices'
import { FormValidationErrors, SignInWithEmail, SignInWithPhone } from '../types/DataInterface'
const { height: SCREEN_HEIGHT } = Dimensions.get('window');


const Login = () => {
  const [activeTab, setActiveTab] = useState("Phone");
  const navigation = UseAppNavigation();
  const [phone, setNumber] = useState('');
  const [email, setEmail] = useState('');
  const [showVerification, setShowVerification] = useState(false);
  const sheetAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const [validationErrors, setValidationErrors] = useState<FormValidationErrors>({
    phone: false,
    email: false,
    phoneLength: false,
  });
  const loginData = useSelector((state: RootState) => state.auth.registrationData)

const isValidPhone = (value :any) => /^[0-9]{9}$/.test(value);

  const onSignInPress = async () => {
    let isValid = true;
    let newErrors: FormValidationErrors = {
      phone: false,
      email: false,
      phoneLength: false,
      phoneInvalid : false,
      emailInvalid : false,

    }
    if(activeTab == "Phone" ){
    if (!phone.trim()) {
      newErrors.phone = true;
      isValid = false;
    } else if (phone.trim().length !== 9) {
      newErrors.phoneLength = true;
      isValid = false;
    }else if(!isValidPhone(phone.trim())){
      newErrors.phoneInvalid = false;
      isValid = false;
    }}
     if(activeTab == "Email" ){
    if (!email.trim()) {
      newErrors.email = true;
      isValid = false;
    }} if (!isValid) {
      setValidationErrors(newErrors);
      return
    }
    setShowVerification(true);
    Animated.timing(sheetAnim, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  };

  const onConfirmNo = () => {
    setShowVerification(false);
  };

  const handleSignIn = async () => {
    try {
     
      if(!loginData){
        Alert.alert("please enter valid data")
      }
      const email = loginData?.Email?.trim();
      const phone = loginData?.Phone?.trim();
      if (email) {
        const reqBody: SignInWithEmail = { Email: email };
        const res = await ApiServices.HandleSignIn(reqBody);
        if (res && res.Success) {
          console.warn("login successfully", res);
          navigation.navigate('SignInOTP');
        }else {
          Alert.alert("please enter valid data");
        }
      } else if (phone) {
        const reqBody: SignInWithPhone = { PhoneNo: phone };
        const res = await ApiServices.HandleSignIn(reqBody);
        if (res.Success) {
          console.warn("OTP send successfully");
          navigation.navigate('SignInOTP');
        } else {
          Alert.alert("please enter valid data");
        }
      }
    } catch (error) {
      Alert.alert("please enter valid data");
      console.warn("server error", error);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <GiftySvg />
      </View>
      <View style={styles.mainContainer}>
        <View>
          <Text style={styles.sigInText}>Sign In</Text>
          <Text style={styles.wellText}>Welcom back you've been missed</Text>
        </View>

        <View style={styles.btncontainer}>
          <TouchableOpacity onPress={() => setActiveTab("Phone")}>
            <View style={styles.BtnPhone}>
              <Text style={{ color: '#A0A0A0', fontWeight: 500, fontSize: 17 }}>Phone</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setActiveTab("Email")}>
            <View style={styles.BtnEmail}>
              <Text style={{ color: '#F08080', fontWeight: 500, fontSize: 17 }}>Email</Text>
            </View></TouchableOpacity>
        </View>
        {activeTab == "Phone" && (
          <View style={styles.inputContainer}>

            <View style={[styles.inputBox, (validationErrors.phone || validationErrors.phoneLength || validationErrors.phoneInvalid) && styles.erroBorder]}>
              <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>  
                 <View style={{ marginStart: 10, }}>
                <Svg width="22" height="20" viewBox="0 0 22 20" fill="none">
                  <Path d="M10.625 0.849609C12.1553 0.849609 13.4004 2.09466 13.4004 3.625V3.84961H17.375C18.9053 3.84961 20.1504 5.09466 20.1504 6.625V11.125C20.1504 12.6553 18.9053 13.9004 17.375 13.9004H12.875C11.3447 13.9004 10.0996 12.6553 10.0996 11.125V10.9004H2.90039V18.625C2.90039 18.9148 2.66484 19.1504 2.375 19.1504C2.08516 19.1504 1.84961 18.9148 1.84961 18.625V4.0957C1.84967 3.15568 2.12837 2.34541 2.61816 1.76758C3.10958 1.1879 3.80788 0.849609 4.625 0.849609H10.625ZM13.4004 8.125C13.4004 9.47548 12.43 10.6004 11.1504 10.8467V11.125C11.1504 12.0757 11.9243 12.8496 12.875 12.8496H17.375C18.3257 12.8496 19.0996 12.0757 19.0996 11.125V6.625C19.0996 5.67434 18.3257 4.90039 17.375 4.90039H13.4004V8.125ZM4.625 1.90039C4.11036 1.90039 3.68417 2.11444 3.38379 2.49023C3.08126 2.86876 2.90044 3.41986 2.90039 4.0957V9.84961H10.625C11.5757 9.84961 12.3496 9.07566 12.3496 8.125V3.625C12.3496 2.67434 11.5757 1.90039 10.625 1.90039H4.625Z" fill="#F08080" stroke="#F08080" stroke-width="0.3" />
                </Svg>

              </View>

                <Text style={styles.prefix}>+966</Text>
                <View style={{ marginStart: 10, marginEnd: 10 }}>
                  <Svg width="12" height="7" viewBox="0 0 12 7" fill="none">
                    <Path d="M1.0374 4.81847e-05L10.6324 4.90235e-05C11.0557 4.90605e-05 11.4216 0.242549 11.5857 0.632549C11.7507 1.02338 11.6691 1.45338 11.3741 1.75672L7.16823 6.08005C6.50656 6.81755 5.1749 6.82922 4.49073 6.06755L0.295731 1.75671C0.000730968 1.45421 -0.0809359 1.02338 0.0840641 0.632548C0.248231 0.242548 0.614063 4.81477e-05 1.0374 4.81847e-05Z" fill="black" />
                  </Svg>
                </View>

                {/* User enters rest of number */}
                <TextInput
                  placeholder="51 234 5678"
                  placeholderTextColor="#A0A0A0"
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={(text) => {
                    setNumber(text);
                    setValidationErrors(prevErrors => ({
                      ...prevErrors,
                      phone: false,
                      phoneLength: false,
                      phoneInvalid : false,
                    }));
                  }}
                  style={styles.inputText}

                />
              </View>
              <View style={styles.errorMasg}>
                <Text>
                  {validationErrors.phone ? (
                    <Text style={{ color: '#F08080' }}>
                      Number is Required
                    </Text>
                  ) : null}
                </Text>
                <Text style={{ marginTop: -20 }}>
                  {validationErrors.phoneLength ? (
                    <Text style={{ color: '#F08080' }}>
                      only 9 digits are Required
                    </Text>
                  ) : null}
                </Text>

                <Text>
                  {validationErrors.phoneInvalid && (
                    <Text style={{ color: '#F08080' }}>Invalid phone number</Text>
                  )}
                </Text>

              </View>
            </View>
          </View>
        )}

        {activeTab == "Email" && (
          <View style={styles.inputContainer}>
            <View style={[styles.inputBox, validationErrors.email && styles.erroBorder]}>
              <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ marginStart: 10, }}>
                  <Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <Path
                      d="M16.0703 0.817383C18.2619 0.821339 20.0458 2.60527 20.0498 4.79688V15.2031C20.0458 17.3947 18.2619 19.1787 16.0703 19.1826H3.92969C1.73808 19.1787 -0.0458487 17.3947 -0.0498047 15.2031V4.79688L-0.0449219 4.59277C0.0652706 2.49552 1.80649 0.821215 3.92969 0.817383H16.0703ZM12.8125 11.4492C12.0609 12.2008 11.0601 12.6123 10 12.6123C8.93599 12.6123 7.93905 12.2007 7.18359 11.4492L0.97168 5.2373V15.2031C0.97168 16.8357 2.29715 18.1611 3.92969 18.1611H16.0703C17.7029 18.1611 19.0283 16.8357 19.0283 15.2031V5.23633L12.8125 11.4492ZM3.92969 1.83887C2.71569 1.84277 1.63693 2.57291 1.1875 3.69824L1.10156 3.91797L7.91016 10.7266C8.46717 11.2836 9.20855 11.5908 10 11.5908C10.7914 11.5908 11.5328 11.2836 12.0938 10.7266L18.9014 3.91797L18.8164 3.69824C18.3669 2.56889 17.292 1.83887 16.0742 1.83887H3.92969Z"
                      fill="#F08080"
                      stroke="#F08080"
                      strokeWidth={0.1}
                    />
                  </Svg>
                </View>
                <TextInput placeholder='Enter Phone Email' placeholderTextColor={'#A0A0A0'} style={{ marginStart: 10, color: 'black' }}
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text.toLowerCase())
                    setValidationErrors(prevError => ({
                      ...prevError,
                      email: false
                    }))
                  }} />
              </View>
              <View style={styles.errorMasg}>
                <Text>
                  {validationErrors.email ? (
                    <Text style={{ color: '#F08080' }}>
                      Email is Required
                    </Text>
                  ) : null}
                </Text>
              </View>
            </View>
          </View>
        )}

        <TouchableOpacity onPress={() => onSignInPress()}>
          <View style={styles.sigInBtn}>
            <Text style={{ color: 'white' }}>Sign In</Text>
          </View>
        </TouchableOpacity>

      </View>
      <View style={styles.footerText}>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text style={{ color: 'gray', fontSize: 15 }}>Don't have an account?
            <Text style={{ color: '#F08080', fontSize: 15, marginTop: 20, textDecorationLine: 'underline', }}>{" "}Sign Up</Text></Text>
        </TouchableOpacity>
      </View>

      {showVerification && (
        <>
          <View
            style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: 'rgba(122, 117, 117, 0.38)'
            }}
          />

          <View style={styles.verificationOverlayContainer}>
            <Animated.View style={[styles.vareficationContainer, { transform: [{ translateY: sheetAnim }] }]}>
              <View style={styles.verificationInfo}>
                <View style={styles.stripIocn}>
                  <Svg width="32" height="4" viewBox="0 0 32 4" fill="none">
                    <Rect opacity="0.4" width="32" height="4" rx="2" fill="#79747E" />
                  </Svg>

                </View>
                <View style={styles.screenIcon}>
                  <Svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <Path d="M31 0H17C12.038 0 8 4.038 8 9V39C8 43.962 12.038 48 17 48H31C35.962 48 40 43.962 40 39V9C40 4.038 35.962 0 31 0ZM29.614 2L28.964 3.948C28.554 5.176 27.41 6 26.118 6H21.884C20.592 6 19.448 5.176 19.038 3.948L18.388 2H29.614ZM38 39C38 42.86 34.86 46 31 46H17C13.14 46 10 42.86 10 39V9C10 5.38 12.774 2.426 16.302 2.07L17.138 4.58C17.82 6.624 19.726 7.998 21.882 7.998H26.116C28.272 7.998 30.178 6.624 30.86 4.58L31.696 2.07C35.224 2.426 37.998 5.378 37.998 9L38 39Z" fill="#F08080" />
                    <Path d="M27 40H21C20.448 40 20 40.448 20 41C20 41.552 20.448 42 21 42H27C27.552 42 28 41.552 28 41C28 40.448 27.552 40 27 40Z" fill="#F08080" />
                  </Svg>
                </View>

                <Text style={styles.verifyText}>Is this is your correct {email ?  'email' : 'number'}</Text>

                <Text style={styles.verifyNumber}>{email ? email : phone}</Text>
              </View>
              <View style={styles.Btncontainer}>
                <TouchableOpacity onPress={() => handleSignIn()}>
                  <View style={styles.sigInBtn}>
                    <Text style={{ color: 'white' }}>yes, send code by {email ? 'email' : 'number'}</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => onConfirmNo()}>
                  <View style={styles.sigUpBtn} >
                    <Text style={{ color: '#F08080' }}>No, I want to change it</Text>
                  </View>
                </TouchableOpacity>
              </View>

            </Animated.View>
          </View>
        </>

      )}

    </View>
  )
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    position: 'relative'
  },
  mainContainer: {
    marginHorizontal: 20,
    marginVertical: -50
  },
  logo: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20
  },
  sigInText: {
    fontWeight: 500,
    color: 'black',
    marginBottom: 10,
    fontSize: 20
  }
  ,

  wellText: {
    color: '#5f5f5fff',
    marginBottom: 10,
    fontSize: 18
  },
  btncontainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    marginVertical: 10,

  },
  BtnPhone: {
    backgroundColor: "#F9F9F9",
    width: 165,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },
  BtnEmail: {
    backgroundColor: "#FEECDC",
    width: 165,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },
  inputContainer: {
    marginTop: 10,
  },



  inputBox: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    height: 52,
    marginTop: 15,
    padding: 4,
    backgroundColor: "#F9F9F9",

  },


  sigInBtn: {
    marginTop: 40,
    backgroundColor: '#F08080',
    width: '100%',
    height: 50,
    color: 'white',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    position: 'absolute',
    bottom: 50,
    alignItems: 'center',
    left: 0,
    right: 0,

  },
  prefix: {
    marginStart: 10,
    fontSize: 16,
    color: '#000',
  },
  erroBorder: {
    borderWidth: 1,
    borderColor: '#F08080',
    borderRadius: 10
  },
  errorMasg: {
    marginEnd: 10,
    position: 'absolute',
    top: -20,
    right: 0
  },
  inputText: {
    color: '#000',
    marginStart: 10, fontSize: 16
  },
  // ../Verification bottom sheet styling
  verificationOverlayContainer: {
    width: '100%',
    position: 'absolute',
    bottom: 0
  }, vareficationContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    elevation: 40,
  },
  stripIocn: {
    marginTop: 10,
    marginBottom: 30,
  },
  screenIcon: {
    marginBottom: 20
  },

  verifyText: {
    color: '#000000',
    lineHeight: 28,
    fontWeight: 400,
    fontSize: 22,
    marginHorizontal: 30,
    textAlign: 'center',   // ➜ Add this
    marginBottom: 15,

  },
  verifyNumber: {
    color: '#F08080',
    fontWeight: 500,
    fontSize: 22,
    marginBottom: 30,

  },

  Btncontainer: {
    marginHorizontal: 20,
    marginBottom: 60
  },

  sigUpBtn: {
    backgroundColor: '#ffffff',
    borderColor: '#F08080',
    borderWidth: 1,
    width: '100%',
    height: 50,
    color: 'white',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20
  },
  verificationInfo: {
    justifyContent: 'center',
    alignItems: 'center'
  },


})