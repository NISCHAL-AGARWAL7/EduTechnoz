package com.StartupProject.EduTechnoz.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponseDto {
    private String token;
    private Long id;
    private String email;
    private String name;
}
