

import axios from 'axios'

export const apiEndPoints = {
    VerifyUserName : '/v1/Home/VerifyUserName',
    GetCities : '/v1/Home/GetCityListing',
    RegisterAndOTP : '/v1/Home/RegisterUserAndSendOTP',
    SigIn  : '/v1/Home/SignIn',
    VerifyOTP : '/v1/Home/VerifyOTP',
    OTPsignIn : '/v1/Home/VerifyOTP-SignIn'
}
const api = axios.create({
    baseURL : 'https://giftee-api-dev.hostinger.bitscollision.net',
    headers  : {
        'Content-Type' : 'application/json',
        'LangID'  : '1'
    }
});
export default api
