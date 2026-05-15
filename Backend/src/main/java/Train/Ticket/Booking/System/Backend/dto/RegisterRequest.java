
package Train.Ticket.Booking.System.Backend.dto;

import Train.Ticket.Booking.System.Backend.Entity.Role;
import lombok.Data;

import java.time.LocalDate;

@Data
public class RegisterRequest {


    private String username;
    private String password;
    private Role role;   // ADMIN or USER

    // COMMON
    private String fullName;
    private String email;
    private String mobile;

    // USER ONLY
    private LocalDate dateOfBirth;
    private String gender;
    private String idProofType;
    private String idProofNumber;

    // ADMIN ONLY
    private String employeeId;
    private String department;
    private String designation;
}

