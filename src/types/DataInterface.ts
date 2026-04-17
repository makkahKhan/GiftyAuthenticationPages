


export interface ResponseObject<T> {
  success: boolean;
  failed: boolean;
  data: T | null;
  error: string;
}

export interface City {
  CityID: number;
  CityNameEn: string | null;
  CityNameAr: string | null;
  CityName: string;
  Status: number;
}

export interface User {
  UserId: number;
  FullNameEn: string | null;
  FullNameAr: string | null;
  UserName: string;
  Email: string;
  Password: string | null;
  DateOfBirth: string | null;
  GenderId: number | null;
  ProfileUrl: string | null;
  Status: number;
  PhoneNo: string;
  CreatedOn: string;
  CreatedBy: number;
  ModifiedOn: string | null;
  ModifiedBy: number | null;
  CityId: number;
  City: string | null;
}

export interface GetCityListingData {
  Data: {
    cities: City[];
  };
}

export interface RegisterUserRequest {
  FullName: string;
  UserName: string;
  CityId: string;
  Phone: string;
  Email: string;
}

export interface VerifyOtpRequest {
  OTP: string;
  Email: string;
  PhoneNo: string;
}

export interface VerifyOtpResponseData {
  Data: {
    Message: string;
    User: User;
  };
}

export interface SignInWithPhone {
  PhoneNo: string;
}
export interface SignInWithEmail {
  Email: string;
}

export type SignInRequest = SignInWithPhone | SignInWithEmail;

export interface FormValidationErrors {
  fullName?: boolean;
  userName?: boolean;
  city ?:  boolean;
  email?: boolean;
  phone?: boolean;
  phoneLength?: boolean;
  emailInvalid?: false,    // new
  phoneInvalid?: false, 

}