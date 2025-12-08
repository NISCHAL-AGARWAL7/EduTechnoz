package com.StartupProject.EduTechnoz.controller;

import com.StartupProject.EduTechnoz.dto.LoginRequestDto;
import com.StartupProject.EduTechnoz.dto.LoginResponseDto;
import com.StartupProject.EduTechnoz.dto.SignupRequestDto;
import com.StartupProject.EduTechnoz.dto.SignupResponseDto;
import com.StartupProject.EduTechnoz.model.User;
import com.StartupProject.EduTechnoz.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;

    @PostMapping("/signup")
    public ResponseEntity<SignupResponseDto> signup(@RequestBody SignupRequestDto req) {
        return ResponseEntity.ok(userService.registerUser(req));
    }

    @PostMapping("/verifyOtp")
    public ResponseEntity<String> verifyOtp(@RequestParam String email, @RequestParam String otp) {
        return ResponseEntity.ok(userService.verifyOtp(email,otp));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> login(@RequestBody LoginRequestDto loginReq) {
        return ResponseEntity.ok(userService.loginUser(loginReq));
    }

    @PostMapping("/send-Otp")
    public ResponseEntity<String> resetPasswordSendOtp(@RequestParam String email) {
        return ResponseEntity.ok(userService.resetPasswordSendOtp(email));
    }

    @PostMapping("/verify-Otp")
    public ResponseEntity<String> resetPasswordVerifyOtp(@RequestParam String email, @RequestParam String otp) {
        return ResponseEntity.ok(userService.resetPasswordVerifyOtp(email,otp));
    }

    @GetMapping("/reset-password-page")
    public ResponseEntity<String> resetPasswordPage(@RequestParam String token) {
        return ResponseEntity.ok(userService.resetPasswordPage(token));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@RequestParam String token, @RequestParam String newPassword) {
        return ResponseEntity.ok(userService.resetPassword(token,newPassword));
    }
}
