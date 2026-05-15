package Train.Ticket.Booking.System.Backend.Entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /* ===== LOGIN ===== */
    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    /* ===== COMMON DETAILS ===== */
    private String fullName;

    @Column(unique = true)
    private String email;

    @Column(length = 10)
    private String mobile;

    /* ===== USER (PASSENGER) DETAILS ===== */
    private LocalDate dateOfBirth;

    private String gender;

    private String idProofType;

    private String idProofNumber;

    /* ===== ADMIN DETAILS ===== */
    private String employeeId;

    private String department;

    private String designation;
}
