package Train.Ticket.Booking.System.Backend.Service;

import Train.Ticket.Booking.System.Backend.Entity.User;
import Train.Ticket.Booking.System.Backend.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepo;

    public User getUserProfileById(Long userId) {
        return userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
