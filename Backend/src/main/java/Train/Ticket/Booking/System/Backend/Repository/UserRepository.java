package Train.Ticket.Booking.System.Backend.Repository;

import Train.Ticket.Booking.System.Backend.Entity.Role;
import Train.Ticket.Booking.System.Backend.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User,Long> {
    Optional<User> findByUsername(String username);

    List<User> findByRole(Role role);
}
