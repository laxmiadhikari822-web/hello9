import otpGenerator from 'otp-generator'


export const otpGen = ()=>{
return otpGenerator.generate(6, {uppercase:false, specialChars:false})
}

// console.log(generateOtp());