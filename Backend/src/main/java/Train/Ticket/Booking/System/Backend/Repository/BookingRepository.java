package Train.Ticket.Booking.System.Backend.Repository;

import Train.Ticket.Booking.System.Backend.Entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserId(Long userId);

}
