package com.StartupProject.EduTechnoz.service;

import com.StartupProject.EduTechnoz.dto.LoginRequestDto;
import com.StartupProject.EduTechnoz.dto.LoginResponseDto;
import com.StartupProject.EduTechnoz.dto.SignupRequestDto;
import com.StartupProject.EduTechnoz.dto.SignupResponseDto;
import com.StartupProject.EduTechnoz.model.Role;
import com.StartupProject.EduTechnoz.model.User;
import com.StartupProject.EduTechnoz.repository.UserRepository;
import com.StartupProject.EduTechnoz.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.*;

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

    private Map<String,String> tokenStorage = new HashMap<>();

    // ------------- SIGNUP -------------
    @Override
    public SignupResponseDto registerUser(SignupRequestDto req) {

        if (userRepository.existsByEmail(req.getEmail())) {
            throw new RuntimeException("User already exists");
        }

        // role choose karega STUDENT / MENTOR
        Role selectedRole;
        if (req.getRole() == null) {
            selectedRole = Role.STUDENT; // default
        } else {
            switch (req.getRole().toUpperCase()) {
                case "STUDENT" -> selectedRole = Role.STUDENT;
                case "MENTOR"  -> selectedRole = Role.MENTOR;
                case "ADMIN"   -> throw new RuntimeException("You cannot register as ADMIN.");
                default        -> throw new RuntimeException("Invalid role selected.");
            }
        }

        Set<Role> roles = new HashSet<>();
        roles.add(selectedRole);

        User saveUser = User.builder()
                .name(req.getName())
                .email(req.getEmail().trim().toLowerCase())
                .password(passwordEncoder.encode(req.getPassword()))
                .verified("false")              // ⭐ IMPORTANT: signup pe false
                .roles(roles)
                .build();

        saveUser = userRepository.save(saveUser);

        System.out.println("Signup -> Saved user id = " + saveUser.getId()
                + ", verified = " + saveUser.getVerified());

        // OTP generate + send
        String otp = EmailService.generateAlphanumericOtp(6);
        otpService.saveOtp(saveUser.getEmail(), otp);

        emailService.sendSimpleEmail(
                saveUser.getEmail(),
                "EduTechnoz Signup OTP",
                "Hello " + saveUser.getName()
                        + ",\nYour OTP is: " + otp + "\nIt will expire in 5 minutes."
        );

        return new SignupResponseDto(
                saveUser.getId(),
                saveUser.getName(),
                saveUser.getEmail()
        );
    }

    // ------------- VERIFY OTP -------------
    @Override
    public String verifyOtp(String email, String otp) {

        // clean email
        email = email.trim().toLowerCase();

        boolean isValid = otpService.validateOtp(email, otp);

        if (!isValid) {
            return "Invalid OTP!";
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        System.out.println("verifyOtp -> Before: verified = " + user.getVerified());

        user.setVerified("true");          // ✅ yahi value set karni hai
        userRepository.saveAndFlush(user); // ✅ force update

        // dubara DB se read karke confirm kar lete hain
        User reloaded = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found after update"));

        System.out.println("verifyOtp -> After : verified = " + reloaded.getVerified());

        return "OTP verified successfully! Your account is now active.";
    }

    // ------------- LOGIN -------------
    @Override
    public LoginResponseDto loginUser(LoginRequestDto loginRequestDto) {
        String email = loginRequestDto.getEmail().trim().toLowerCase();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(loginRequestDto.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        // verified check
        String v = user.getVerified();
        System.out.println("loginUser -> verified in DB = " + v);

        if (v == null || !v.trim().equalsIgnoreCase("true")) {
            throw new RuntimeException("You are not verified yet. Please verify OTP first.");
        }

        String token = jwtUtil.generateToken(user.getEmail());

        List<String> roleNames = user.getRoles().stream()
                .map(Enum::name)
                .toList();

        return new LoginResponseDto(
                token,
                user.getId(),
                user.getEmail(),
                user.getName(),
                roleNames
        );
    }

    // ------------- RESET PASSWORD (tumhara hi logic) -------------
    @Override
    public String resetPasswordSendOtp(String email){
        String otp = EmailService.generateAlphanumericOtp(6);
        otpService.saveOtp(email, otp);
        emailService.sendSimpleEmail(
                email,
                "EduTechnoz reset password Verification OTP",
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

            user.setPassword(passwordEncoder.encode(newPassword));
            userRepository.save(user);
            tokenStorage.remove(email);
            return "✅ Password successfully changed!";
        } catch (Exception e) {
            return "❌ Invalid or expired reset link!";
        }
    }
}
