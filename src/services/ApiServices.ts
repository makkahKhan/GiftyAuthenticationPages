import { RegisterUserRequest, SignInRequest, SignInWithEmail, SignInWithPhone, User, VerifyOtpRequest } from "../types/DataInterface";
import api, { apiEndPoints } from "../utils/Api";


export const ApiServices = {
  // ApiServices.js

//    verifyUserName: async (uname: string) => {
//     const res = await api.post(apiEndPoints.VerifyUserName, uname,);
//     return res
// },

verifyUserName: async (uname: string) => {
  try {
    // Send raw JSON string — backend handles it as [FromBody] string
    const { data } = await api.post(
      apiEndPoints.VerifyUserName,
      JSON.stringify(uname) // raw JSON string
    );

    return data; // can be "" or JSON object

  } catch (error: any) {
    if (error.response && error.response.data !== undefined) {
      // return backend error body instead of throwing
      return error.response.data;
    }
    // If no backend data, rethrow
    throw error;
  }
},

fetchCities : async() => {
     const res = await api.get(apiEndPoints.GetCities);
     return  res.data; 
   
},

handleSubmission : async(req : RegisterUserRequest) => {
      const res = await api.post(apiEndPoints.RegisterAndOTP, req );
    return res.data
}
,

OTPvarification : async(payload :VerifyOtpRequest) => {
    const res = await api.post(apiEndPoints.VerifyOTP,payload);
    return res.data
},

HandleSignIn : async(req : SignInRequest) => {
    const res = await api.post(apiEndPoints.SigIn , req);
    return res.data
},

SignInOTPvarification : async(payload :VerifyOtpRequest) => {
    const res = await api.post(apiEndPoints.OTPsignIn,payload);
    return res.data
},

}