package com.StartupProject.EduTechnoz.service;

import com.StartupProject.EduTechnoz.dto.LoginRequestDto;
import com.StartupProject.EduTechnoz.dto.LoginResponseDto;
import com.StartupProject.EduTechnoz.dto.SignupRequestDto;
import com.StartupProject.EduTechnoz.dto.SignupResponseDto;
import com.StartupProject.EduTechnoz.model.User;
import org.springframework.stereotype.Service;

@Service
public interface UserService {
    SignupResponseDto registerUser(SignupRequestDto req);
    LoginResponseDto loginUser(LoginRequestDto loginRequestDto);
    String verifyOtp(String email, String otp);
    String resetPasswordSendOtp(String email);
    String resetPasswordVerifyOtp(String email, String otp);
    String resetPasswordPage(String token);
    String resetPassword(String token, String newPassword);
}
