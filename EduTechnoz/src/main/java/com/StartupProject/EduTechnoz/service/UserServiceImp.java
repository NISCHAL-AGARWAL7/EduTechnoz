package com.StartupProject.EduTechnoz.service;

import com.StartupProject.EduTechnoz.dto.LoginRequestDto;
import com.StartupProject.EduTechnoz.dto.LoginResponseDto;
import com.StartupProject.EduTechnoz.dto.SignupResponseDto;
import com.StartupProject.EduTechnoz.model.User;
import com.StartupProject.EduTechnoz.repository.UserRepository;
import com.StartupProject.EduTechnoz.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class UserServiceImp implements UserService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JwtUtil jwtUtil;
    @Autowired
    private EmailService emailService;
    @Autowired
    private OtpService otpService;
    private Map<String,String> tokenStorage= new HashMap<>();

    @Override
    public SignupResponseDto registerUser(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("User already exists"); // yaha exception throw hoga
        }
        user.setVerified(String.valueOf(false));
        User saveUser = User.builder()
                .name(user.getName())
                .email(user.getEmail())
                .password(passwordEncoder.encode(user.getPassword()))
                .build();
        userRepository.save(saveUser);
        System.out.println("Generated ID: " + saveUser.getId());
        String otp = EmailService.generateAlphanumericOtp(6);

        otpService.saveOtp(user.getEmail(), otp);

        emailService.sendSimpleEmail(
                saveUser.getEmail(),
                "Trip Planner Signup Otp",
                "Hello " + user.getName() + ",\nYour OTP is: " + otp + "\nIt will expire in 5 minutes."
        );
        return new SignupResponseDto(
                saveUser.getId(),
                saveUser.getName(),
                saveUser.getEmail()
        );
    }

    @Override
    public String verifyOtp(String email, String otp){
        boolean isValid = otpService.validateOtp(email, otp);

        if (isValid) {
            User user = userRepository.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            user.setVerified(String.valueOf(true));
            userRepository.save(user);
            return "OTP verified successfully! Your account is now active.";
        }
        else {
            return "Invalid Otp!";
        }
    }

    @Override
    public LoginResponseDto loginUser(LoginRequestDto loginRequestDto) {
        User user = userRepository.findByEmail(loginRequestDto.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(loginRequestDto.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        if(user.getVerified(String.valueOf(false))){
            throw new RuntimeException("You are not Verified yet");
        }

        String token = jwtUtil.generateToken(user.getEmail());

        return new LoginResponseDto(
                token,
                user.getId(),
                user.getEmail(),
                user.getName()
        );
    }

    @Override
    public String resetPasswordSendOtp(String email){
    String otp = EmailService.generateAlphanumericOtp(6);
        otpService.saveOtp(email, otp);
        emailService.sendSimpleEmail(
                email,
                "Trip Planner reset password Verification OTP",
                "Your OTP is: " + otp
        );
        return "✅ OTP sent to email. Please verify!";
    }

    @Override
    public String resetPasswordVerifyOtp(String email, String otp) {

        boolean isValid = otpService.validateOtp(email, otp);

        if (!isValid) {
            return "❌ Invalid or expired OTP!";
        }

        String resetToken = jwtUtil.generateToken(email);
        tokenStorage.put(email, resetToken);

        String resetLink = "http://localhost:5173/resetPassword?token=" + resetToken;

        emailService.sendSimpleEmail(
                email,
                "Password Reset Request",
                "Click the link below to reset your password:\n\n" + resetLink
        );

        return "✅ OTP verified! Reset password link sent to your email.";
    }

    @Override
    public String resetPasswordPage(String token) {
        try {
            String email = jwtUtil.extractUsername(token);
            return "Please enter new password for: " + email;
        } catch (Exception e) {
            return "❌ Invalid or expired reset link!";
        }
    }

    @Override
    public String resetPassword(String token, String newPassword) {
        try {
            String email = jwtUtil.extractUsername(token);
            if (email == null) {
                return "❌ Invalid or expired reset link!";
            }
            User user = userRepository.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("User not found!"));

            // 3. Update password
            user.setPassword(passwordEncoder.encode(newPassword));
            userRepository.save(user);
            tokenStorage.remove(email);
            return "✅ Password successfully changed!";
        } catch (Exception e) {
            return "❌ Invalid or expired reset link!";
        }
    }
}
