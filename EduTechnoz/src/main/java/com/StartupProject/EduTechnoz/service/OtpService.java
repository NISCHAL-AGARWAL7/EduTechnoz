package com.StartupProject.EduTechnoz.service;

import com.StartupProject.EduTechnoz.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import java.time.Duration;

@Service
public class OtpService {

    @Autowired
    private StringRedisTemplate redisTemplate;
    @Autowired
    private UserRepository userRepository;

    public void saveOtp(String email, String otp) {
        redisTemplate.opsForValue().set("otp:" + email, otp, Duration.ofMinutes(5));
    }

    public boolean validateOtp(String email, String otp) {
        String key = "otp:" + email;
        String storedOtp = redisTemplate.opsForValue().get(key);

        if (storedOtp == null) {
            // OTP expired → user ko delete karna
            userRepository.findByEmail(email).ifPresent(userRepository::delete);
            throw new RuntimeException("OTP expired or not found. User removed from system.");
        }

        boolean isValid = storedOtp.equals(otp);

        if (isValid) {
            redisTemplate.delete(key);
        }
        return isValid;
    }
}

