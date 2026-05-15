package Train.Ticket.Booking.System.Backend.controller;

import Train.Ticket.Booking.System.Backend.Entity.Booking;
import Train.Ticket.Booking.System.Backend.Entity.BookingPassenger;
import Train.Ticket.Booking.System.Backend.Service.AuthService;
import Train.Ticket.Booking.System.Backend.Service.BookingService;
import Train.Ticket.Booking.System.Backend.dto.AuthResponse;
import Train.Ticket.Booking.System.Backend.dto.LoginRequest;
import Train.Ticket.Booking.System.Backend.dto.RegisterRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/auth")
@CrossOrigin("http://localhost:5173/")
public class AuthController {

    @Autowired
    private AuthService authService;

//    @Autowired
//    private BookingService bookingService;


    // SINGLE REGISTRATION
    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request) {
        authService.register(request);
        return "Registration successful";
    }

    // LOGIN
    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }


}

