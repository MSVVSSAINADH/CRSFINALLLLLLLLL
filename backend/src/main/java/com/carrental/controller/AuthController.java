package com.carrental.controller;

import com.carrental.dto.SignupRequest;
import com.carrental.dto.LoginRequest;
import com.carrental.dto.UserDto;
import com.carrental.entity.User;
import com.carrental.repository.UserRepository;
import com.carrental.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin("*")
public class AuthController {
    private final AuthService authService;
    private final UserRepository userRepository;

    @PostMapping("/signup")
    public ResponseEntity<?> signupCustomer(@RequestBody SignupRequest signupRequest) {
        if (authService.hasCustomerWithEmail(signupRequest.getEmail()))
            return new ResponseEntity<>("Customer already exists", HttpStatus.NOT_ACCEPTABLE);

        UserDto createdCustomer = authService.createCustomer(signupRequest);
        if (createdCustomer == null)
            return new ResponseEntity<>("Customer not created, Try again", HttpStatus.BAD_REQUEST);
        return new ResponseEntity<>(createdCustomer, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        Optional<User> optionalUser = userRepository.findByEmail(loginRequest.getEmail());
        if (optionalUser.isPresent()) {
            if (optionalUser.get().getPassword().equals(loginRequest.getPassword())) {
                UserDto userDto = new UserDto();
                userDto.setId(optionalUser.get().getId());
                userDto.setName(optionalUser.get().getName());
                userDto.setEmail(optionalUser.get().getEmail());
                userDto.setRole(optionalUser.get().getRole());
                return new ResponseEntity<>(userDto, HttpStatus.OK);
            } else {
                return new ResponseEntity<>("Wrong password", HttpStatus.UNAUTHORIZED);
            }
        } else {
            return new ResponseEntity<>("User not found", HttpStatus.NOT_FOUND);
        }
    }

    // For initializing admin
    @PostMapping("/admin/signup")
    public ResponseEntity<?> signupAdmin(@RequestBody SignupRequest signupRequest) {
        if (authService.hasCustomerWithEmail(signupRequest.getEmail()))
            return new ResponseEntity<>("User already exists", HttpStatus.NOT_ACCEPTABLE);

        UserDto createdAdmin = authService.createAdmin(signupRequest);
        if (createdAdmin == null)
            return new ResponseEntity<>("Admin not created, Try again", HttpStatus.BAD_REQUEST);
        return new ResponseEntity<>(createdAdmin, HttpStatus.CREATED);
    }
}
