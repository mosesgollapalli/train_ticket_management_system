package Train.Ticket.Booking.System.Backend.Service;

import Train.Ticket.Booking.System.Backend.Entity.Role;
import Train.Ticket.Booking.System.Backend.Entity.User;
import Train.Ticket.Booking.System.Backend.Repository.UserRepository;
import Train.Ticket.Booking.System.Backend.dto.*;
import Train.Ticket.Booking.System.Backend.util.JWTUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    @Autowired
    private UserRepository repo;
    @Autowired
    private PasswordEncoder encoder;
    @Autowired
    private JWTUtil jwtUtil;

public void register(RegisterRequest request) {

    User user = new User();

    // LOGIN DETAILS
    user.setUsername(request.getUsername());
    user.setPassword(encoder.encode(request.getPassword()));

    // ROLE (controlled in backend)
    Role role = request.getRole();
    user.setRole(role);

    // COMMON DETAILS
    user.setFullName(request.getFullName());
    user.setEmail(request.getEmail());
    user.setMobile(request.getMobile());

    // USER (PASSENGER)
    if (role == Role.USER) {
        user.setDateOfBirth(request.getDateOfBirth());
        user.setGender(request.getGender());
        user.setIdProofType(request.getIdProofType());
        user.setIdProofNumber(request.getIdProofNumber());

        // ADMIN fields ignored automatically (remain NULL)
    }

    // ADMIN
    else if (role == Role.ADMIN) {
        user.setEmployeeId(request.getEmployeeId());
        user.setDepartment(request.getDepartment());
        user.setDesignation(request.getDesignation());

        // USER fields ignored automatically (remain NULL)
    }

    repo.save(user);
}



//    public AuthResponse login(LoginRequest request){
//        User user=repo.findByUsername(request.getUsername())
//                .orElseThrow(()->new RuntimeException("Invalid Credentials"));
//        if(!encoder.matches(request.getPassword(), user.getPassword())){
//            throw new RuntimeException("Invalid Credentials");
//        }
//       String token= jwtUtil.generateToken(
//                user.getUsername(),
//                user.getRole().name()
//        );
//
//        return new AuthResponse(token,user.getRole().name());
//    }
public AuthResponse login(LoginRequest request){
    // Find user by username
    User user = repo.findByUsername(request.getUsername())
            .orElseThrow(() -> new RuntimeException("Invalid Credentials"));

    // Check password
    if (!encoder.matches(request.getPassword(), user.getPassword())) {
        throw new RuntimeException("Invalid Credentials");
    }

    // Generate token including userId
    String token = jwtUtil.generateToken(
            user.getId(),          // 👈 Include userId
            user.getUsername(),
            user.getRole().name()
    );

    return new AuthResponse(token, user.getRole().name());
}

}
