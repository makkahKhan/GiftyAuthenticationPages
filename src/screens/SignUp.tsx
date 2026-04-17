import React, { use, useEffect, useRef, useState } from 'react'
import { Text, TouchableOpacity, View, TextInput, StyleSheet, FlatList, Alert, Animated, Dimensions } from 'react-native'
import GiftySvg from '../Components/GiftySvg'
import AntDesign from 'react-native-vector-icons/AntDesign'
import Feather from 'react-native-vector-icons/Feather'
import Svg, { G, Path, Rect } from 'react-native-svg'
import { City, FormValidationErrors, RegisterUserRequest } from '../types/DataInterface'
import { UseAppNavigation } from '../hooks/UseNavigation'
import { ApiServices } from '../services/ApiServices'
import { storeRegistrationData } from '../redux/slices/authSlice';
import { useDispatch } from 'react-redux'
const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const SignUp = () => {
  const dispatch = useDispatch();
  const [step, setStep] = useState<number>(1);
  const [city, setCity] = useState<City | null>(null);
  const [open, setOpen] = useState<boolean>(false);
  const [cities, setCities] = useState<City[]>([]);
  const [Phone, setNumber] = useState('');
  const [FullName, setFullNameEn] = useState('');
  const [UserName, setUserName] = useState('')
  const [Email, setEmail] = useState('');
  const navigation = UseAppNavigation()
  const [showVerification, setShowVerification] = useState(false);
  const sheetAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const [validationErrors, setValidationErrors] = useState<FormValidationErrors>({
    fullName: false,
    userName: false,
    city: false,
    email: false,
    phone: false,
    phoneLength: false,
  })
  const handleToggle = () => setOpen(prev => !prev);

  const selectedCityName = city ? city.CityName : 'City';
  const handleSelect = (city: City) => {
    setCity(city);
    setOpen(false)
    setValidationErrors(prev => ({
      ...prev,
      city: false,
    }));
  }

  const progressPercent = (step / 4) * 100;

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await ApiServices.fetchCities();
        if (response.Success == true) {
          setCities(response.Data.cities);
          console.warn("Cities Fetch Successfully", response)
        } else {
          console.warn("error while Cities Fetching", response.data)
        }
      } catch (err) {
        console.warn('Error fetching cities:', err);
      }
    }
    fetch();
  }, [])

  const handleSubmission = async () => {

    try {
      if (!city) { Alert.alert("please selectCity First"); return; }
      const userSignUpData: RegisterUserRequest = {
        UserName,
        FullName,
        CityId: city.CityID.toString(),
        Phone,
        Email
      }
      const body = await ApiServices.handleSubmission(userSignUpData);
      if (body && body.Success) {
        dispatch(storeRegistrationData(userSignUpData));
        console.log('REDUX SUCCESS: Registration data dispatched and stored.', userSignUpData);
        console.log("PERSISTED REGISTRATION DATA:", userSignUpData);
        console.warn('User registered successfully:', body);
        navigation.navigate('SignUpOTP');
      } else {
        const errMsg = body.error || 'Registration failed';
        console.warn('User not registered:', errMsg);
      }
    } catch (err) {
      console.warn('Registration error:', err);
      Alert.alert('Error', 'Network/server error — please try again.');
    }

  };

  const onSignUpPress = async () => {
    let isValid = true;
    let newErrors: FormValidationErrors = {
      phone: false,
      email: false,
      phoneLength: false,
    };

    if (step === 3) {
      if (!Phone.trim()) {
        newErrors.phone = true;
        isValid = false;
      } else if (Phone.trim().length !== 9) {
        newErrors.phoneLength = true;
        isValid = false
      }
      if (!Email.trim()) {
        newErrors.email = true;
        isValid = false;
      }
      if (!isValid) {
        setValidationErrors(newErrors);
        return;
      }
    }
    setShowVerification(true);
    Animated.timing(sheetAnim, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  };

  const closeVerification = () => {
    Animated.timing(sheetAnim, {
      toValue: SCREEN_HEIGHT,
      duration: 0,
      useNativeDriver: true,
    }).start(() => {
      setShowVerification(false);
    });
  };

  const onConfirmNo = () => {
    closeVerification();
  };


  const handleNext = async () => {
    let isValid = true;
    let newErrors: FormValidationErrors = {
      fullName: false,
      userName: false,
      city: false,
    };

    if (step === 1) {

      if (!FullName.trim()) {
        newErrors.fullName = true;
        isValid = false;
      }
      if (!UserName.trim()) {
        newErrors.userName = true;
        isValid = false;
      }
      if (!isValid) {
        setValidationErrors(newErrors);
        return;
      }
      try {
        const res = await ApiServices.verifyUserName(
          UserName.trim().toLowerCase()
        );
        console.log("VERIFY RESPONSE:", res);
        if (typeof res === "string" && res.trim().length === 0) {
          console.warn("username is available", res)

          setStep(2);
        } else {
          Alert.alert("Username already exists");
        }

      } catch (err) {
        console.warn("Username API Error:", err);
        Alert.alert("Username API Error");
      }
      setValidationErrors(newErrors);
      return;
    }
    else if (step === 2) {
      if (!city) {
        newErrors.city = true;
        isValid = false;
      }
      if (!isValid) {
        setValidationErrors(newErrors);
        return;
      }
      setStep(3);

    }
    if (step < 3) {
      setStep(step + 1);
    }
  };


  return (
    <View style={styles.container}>
      <View style={{ position: 'absolute', top: 30, marginHorizontal: 20 }}>
        {step > 1 && (
          <TouchableOpacity onPress={() => setStep(step - 1)}>
            <AntDesign name="left" size={23} color="#F08080" />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.logo}>
        <GiftySvg />
      </View>
      <View style={styles.mainContainer}>
        <View>
          <Text style={styles.sigInText}>
            {step === 1 ? "Let's Start Name & User Name"
              : step === 2 ? "Select your City"
                : "Phone Number"}
          </Text>
        </View>
        <View style={styles.infoContainer}>
          <View>
            <Text style={styles.infoText}> 
              
              {step > 1 && step < 3 ? 'City' : 'Personal information'}</Text>
          </View>
          <View>
            <Text style={styles.stepText}>Step {step} of 3</Text>
          </View>
        </View>

        <View style={styles.stepConatainer}>
          <View style={styles.stepRow} />
          <View style={[styles.stepBg, { width: `${progressPercent}%` } as any]} />
        </View>
        {step == 1 ? (
          <>
            <View style={styles.inputContainer}>
              <View style={[styles.inputBox, validationErrors.fullName && styles.erroBorder]}>
                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                  <View style={{ marginStart: 10, }}>
                    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <Path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#F08080" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                      <Path d="M20.59 22C20.59 18.13 16.74 15 12 15C7.26 15 3.41 18.13 3.41 22" stroke="#F08080" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    </Svg>

                  </View>
                  <TextInput placeholder='Full Name' placeholderTextColor={'#A0A0A0'}
                    value={FullName}
                    onChangeText={(text) => {
                      setFullNameEn(text);
                      setValidationErrors(prevErrors => ({
                        ...prevErrors,
                        fullName: false,
                      }));
                    }}
                    style={styles.inputText}
                  />
                </View>
                <View style={styles.errorMasg}>             
                  {validationErrors.fullName ? (
                    <Text style={{ color: '#F08080' }}>
                      Full is Required
                    </Text>
                  ) : null}
        
                </View>
              </View>

              <View style={[styles.inputBox, validationErrors.userName && styles.erroBorder]}>
                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>                <View style={{ marginStart: 10, }}>
                  <Svg width="21" height="22" viewBox="0 0 21 22" fill="none">
                    <Path d="M20.9558 14.125C20.9558 13.7108 20.62 13.375 20.2058 13.375H14.2058C13.7916 13.375 13.4558 13.7108 13.4558 14.125C13.4558 14.5392 13.7916 14.875 14.2058 14.875H20.2058C20.62 14.875 20.9558 14.5392 20.9558 14.125Z" fill="#2196F3" />
                    <Path d="M20.9558 17.125C20.9558 16.7108 20.62 16.375 20.2058 16.375H16.2058C15.7916 16.375 15.4558 16.7108 15.4558 17.125C15.4558 17.5392 15.7916 17.875 16.2058 17.875H20.2058C20.62 17.875 20.9558 17.5392 20.9558 17.125Z" fill="#2196F3" />
                    <Path d="M20.9558 20.125C20.9558 19.7108 20.62 19.375 20.2058 19.375H18.2058C17.7916 19.375 17.4558 19.7108 17.4558 20.125C17.4558 20.5392 17.7916 20.875 18.2058 20.875H20.2058C20.62 20.875 20.9558 20.5392 20.9558 20.125Z" fill="#2196F3" />
                    <Path fill-rule="evenodd" clip-rule="evenodd" d="M9.82801 1.5C7.75693 1.5 6.078 3.17893 6.078 5.25C6.078 7.32107 7.75693 9 9.82801 9C11.8991 9 13.578 7.32107 13.578 5.25C13.578 3.17893 11.8991 1.5 9.82801 1.5ZM4.578 5.25C4.578 2.35051 6.92851 0 9.82801 0C12.7275 0 15.078 2.35051 15.078 5.25C15.078 8.1495 12.7275 10.5 9.82801 10.5C6.92851 10.5 4.578 8.1495 4.578 5.25Z" fill="#F08080" />
                    <Path fill-rule="evenodd" clip-rule="evenodd" d="M10.6663 13.6779C7.55732 13.5141 4.41465 14.1845 1.58366 15.6889C1.53218 15.7162 1.5 15.7698 1.5 15.8281V19.4999C1.5 19.638 1.61193 19.7499 1.75 19.7499H11.7058C12.12 19.7499 12.4558 20.0857 12.4558 20.4999C12.4558 20.9142 12.12 21.2499 11.7058 21.2499H1.75C0.7835 21.2499 0 20.4664 0 19.4999V15.8281C0 15.215 0.33839 14.652 0.87977 14.3643C3.95481 12.7302 7.36859 12.0021 10.7452 12.18C11.1589 12.2018 11.4765 12.5548 11.4547 12.9684C11.4329 13.3821 11.08 13.6997 10.6663 13.6779Z" fill="#F08080" />
                    <Path d="M20.9558 14.125C20.9558 13.7108 20.62 13.375 20.2058 13.375H14.2058C13.7916 13.375 13.4558 13.7108 13.4558 14.125C13.4558 14.5392 13.7916 14.875 14.2058 14.875H20.2058C20.62 14.875 20.9558 14.5392 20.9558 14.125Z" fill="#F08080" />
                    <Path d="M20.9558 17.125C20.9558 16.7108 20.62 16.375 20.2058 16.375H16.2058C15.7916 16.375 15.4558 16.7108 15.4558 17.125C15.4558 17.5392 15.7916 17.875 16.2058 17.875H20.2058C20.62 17.875 20.9558 17.5392 20.9558 17.125Z" fill="#F08080" />
                    <Path d="M20.9558 20.125C20.9558 19.7108 20.62 19.375 20.2058 19.375H18.2058C17.7916 19.375 17.4558 19.7108 17.4558 20.125C17.4558 20.5392 17.7916 20.875 18.2058 20.875H20.2058C20.62 20.875 20.9558 20.5392 20.9558 20.125Z" fill="#F08080" />
                  </Svg>
                </View>
                  <TextInput
                    placeholder="User Name"
                    value={UserName}
                    onChangeText={(text) => {
                      setUserName(text.toLowerCase());
                      setValidationErrors(prevErrors => ({
                        ...prevErrors,
                        userName: false,
                      }));
                    }}
                    placeholderTextColor="#A0A0A0"
                    style={styles.inputText}
                  />
                </View>
                <View style={styles.errorMasg}>
                
                  {validationErrors.userName ? (
                    <Text style={{ color: '#F08080' }}>
                      userName is Required
                    </Text>
                  ) : null}
                
                </View>
              </View>
            </View>
          </>
        ) : null}

        {step == 2 ? (
          <View style={styles.inputContainer}>
            <View style={[styles.inputBox, validationErrors.city && styles.erroBorder]}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Feather name={'map-pin'} size={20} color='#F08080' />
                <Text style={{ color: city ? '#0000' : '#A0A0A0', marginStart: 10 }}>
                  {selectedCityName}
                </Text>
              </View>
              <TouchableOpacity onPress={handleToggle}>
                <Feather name={open ? 'chevron-up' : 'chevron-down'} size={20} color='#F08080' />
              </TouchableOpacity>

              {open && (
                <View style={styles.dropdown}>
                  <FlatList
                    data={cities}
                    keyExtractor={item => item.CityID.toString()}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={styles.dropdownItem}
                        onPress={() => handleSelect(item)}>
                        <Text style={styles.dropdownItemText}>{item.CityName}</Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              )}

              <View style={styles.errorMasg}>
               
                  {validationErrors.city ? (
                    <Text style={{ color: '#F08080' }}>
                      City is Required
                    </Text>
                  ) : null}
               
              </View>

            </View>
          </View>

        ) : null}
        {step == 3 ? (
          <View style={styles.inputContainer}>
            <View style={[styles.inputBox, (validationErrors.phone || validationErrors.phoneLength) && styles.erroBorder]}>
              <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>              <View style={{ marginStart: 10, }}>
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

                <TextInput
                  placeholder="51 234 5678"
                  placeholderTextColor="#A0A0A0"
                  keyboardType="phone-pad"
                  value={Phone}
                  onChangeText={(text) => {
                    setNumber(text);
                    setValidationErrors(prevErrors => ({
                      ...prevErrors,
                      phone: false,
                      phoneLength: false,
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
              </View>
            </View>

            <View style={[styles.inputBox, validationErrors.email && styles.erroBorder]}>
              <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ marginStart: 8, }}>
                  <Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <Path
                      d="M16.0703 0.817383C18.2619 0.821339 20.0458 2.60527 20.0498 4.79688V15.2031C20.0458 17.3947 18.2619 19.1787 16.0703 19.1826H3.92969C1.73808 19.1787 -0.0458487 17.3947 -0.0498047 15.2031V4.79688L-0.0449219 4.59277C0.0652706 2.49552 1.80649 0.821215 3.92969 0.817383H16.0703ZM12.8125 11.4492C12.0609 12.2008 11.0601 12.6123 10 12.6123C8.93599 12.6123 7.93905 12.2007 7.18359 11.4492L0.97168 5.2373V15.2031C0.97168 16.8357 2.29715 18.1611 3.92969 18.1611H16.0703C17.7029 18.1611 19.0283 16.8357 19.0283 15.2031V5.23633L12.8125 11.4492ZM3.92969 1.83887C2.71569 1.84277 1.63693 2.57291 1.1875 3.69824L1.10156 3.91797L7.91016 10.7266C8.46717 11.2836 9.20855 11.5908 10 11.5908C10.7914 11.5908 11.5328 11.2836 12.0938 10.7266L18.9014 3.91797L18.8164 3.69824C18.3669 2.56889 17.292 1.83887 16.0742 1.83887H3.92969Z"
                      fill="#F08080"
                      stroke="#F08080"
                      strokeWidth={0.1}
                    />
                  </Svg>
                </View>
                <TextInput placeholder='User Email'
                  value={Email}
                  onChangeText={(text) => {
                    setEmail(text.toLowerCase());
                    setValidationErrors(prevErrors => ({
                      ...prevErrors,
                      email: false,
                    }));
                  }}
                  placeholderTextColor={'#A0A0A0'} style={styles.inputText} />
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
        ) : null}
        <TouchableOpacity onPress={() => {
          if (step < 3) {
            handleNext();
          } else {
            onSignUpPress();
          }
        }}>
          <View style={[styles.sigInBtn, step === 2 ? { marginTop: 90 } : { marginTop: 25 }]}>
            <Text style={{ color: 'white' }}>
              {step < 3 ? 'Next' : 'Sign Up'}
            </Text>
          </View>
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

                <Text style={styles.verifyText}>Is this is your correct Number ?</Text>

                <Text style={styles.verifyNumber}>{Phone}</Text>
              </View>
              <View style={styles.Btncontainer}>
                <TouchableOpacity onPress={() => handleSubmission()}>
                  <View style={styles.sigInBtn}>
                    <Text style={{ color: 'white' }}>yes, send code by number</Text>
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

export default SignUp

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#ffff'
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

  infoText: {
    color: '#5f5f5fff',
    marginBottom: 10,
    fontSize: 18
  },

  stepText: {
    color: '#A0A0A0',
    marginBottom: 10,
    fontSize: 15
  },
  inputContainer: {
    marginTop: 10,
  },
  boxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    alignItems: 'center',
    borderWidth: 1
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
    borderRadius: 8

  },

  inputbox: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    height: 52,
    marginTop: 15,
    padding: 4,
  },

  sigInBtn: {
    backgroundColor: '#F08080',
    width: '100%',
    height: 50,
    color: 'white',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  stepConatainer: {
    position: 'relative'
  },
  stepRow: {
    width: '100%',
    height: 10,
    backgroundColor: '#D9D9D9',
    borderRadius: 10
  }
  ,
  stepBg: {
    width: '10%',
    position: 'absolute',
    height: 10,
    backgroundColor: '#F08080',
    borderRadius: 10
  }
  ,
  prefix: {
    marginStart: 10,
    fontSize: 16,
    color: '#000',
  },
  inputText: {
    color: '#000',
    marginStart: 10, fontSize: 16
  },

  dropdown: {
    position: 'absolute',
    top: 50,
    width: '100%',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    zIndex: 1000,
    elevation: 5,
    maxHeight: 300

  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f4f3f3ff',
    width: '100%',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#444343ff',
  },
  // ../Verification bottom sheet styling
  verificationOverlayContainer: {
    width: '100%',
    position: 'absolute',
    bottom: 0
  },
  vareficationContainer: {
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
  erroBorder: {
    borderWidth: 1,
    borderColor: '#F08080',
    borderRadius: 8
  },
  errorMasg: {
    marginEnd: 10,
    position: 'absolute',
    top: -20,
    right: 0
  }

})
