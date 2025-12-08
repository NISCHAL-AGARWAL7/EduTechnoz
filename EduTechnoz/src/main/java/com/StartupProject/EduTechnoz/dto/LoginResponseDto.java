package com.StartupProject.EduTechnoz.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
public class LoginResponseDto {
    private String token;
    private Long id;
    private String email;
    private String name;
    private List<String> roles;
}
