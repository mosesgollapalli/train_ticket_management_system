package Train.Ticket.Booking.System.Backend.Service;

import Train.Ticket.Booking.System.Backend.Entity.Role;
import Train.Ticket.Booking.System.Backend.Entity.User;
import Train.Ticket.Booking.System.Backend.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminService {
    @Autowired
    private UserRepository userRepo;


    public User getAdminProfileById(Long adminId) {

        User admin = userRepo.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (!admin.getRole().name().equals("ADMIN")) {
            throw new RuntimeException("Access denied");
        }

        return admin;
    }

    // ✅ View all USERS only (not admin)
    public List<User> getAllUsers() {
        return userRepo.findByRole(Role.USER);
    }

    // ✅ Delete user
    public String deleteUser(Long userId) {
        userRepo.deleteById(userId);
        return "User deleted successfully";
    }
}
