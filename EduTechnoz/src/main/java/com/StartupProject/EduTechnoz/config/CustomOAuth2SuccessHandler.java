package com.StartupProject.EduTechnoz.config;

import com.StartupProject.EduTechnoz.model.User;
import com.StartupProject.EduTechnoz.repository.UserRepository;
import com.StartupProject.EduTechnoz.security.JwtUtil;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
public class CustomOAuth2SuccessHandler implements AuthenticationSuccessHandler {

    @Value("${frontend.url}")
    private String frontendUrl;

    @Autowired
    private UserRepository userRepository;
    private final JwtUtil jwtUtil;

    public CustomOAuth2SuccessHandler(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request,
                                        HttpServletResponse response,
                                        Authentication authentication) throws IOException, ServletException {
        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();
        String email = oAuth2User.getAttribute("email");
        String name = oAuth2User.getAttribute("name");
        String username = email != null ? email.split("@")[0] : "googleUser";

        // generate JWT
        String token = jwtUtil.generateToken(email);
        Optional<User> optionalUser = userRepository.findByEmail(email);

        if (optionalUser.isEmpty()) {
            // redirect to login page with error message
            response.sendRedirect(frontendUrl+"/?error=Account not created yet. Please sign up first.");
            return;
        }

        User user = optionalUser.get();
        String roles = user.getRoles().stream()
                .map(Enum::name)           // STUDENT, MENTOR, ADMIN
                .collect(Collectors.joining(","));

        response.sendRedirect(frontendUrl+"/oauth2/success"
                + "?token=" + token
                + "&id=" + user.getId()
                + "&email=" + email
                + "&name=" + name
                + "&roles=" + roles);
    }
}
