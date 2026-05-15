package Train.Ticket.Booking.System.Backend.Repository;

import Train.Ticket.Booking.System.Backend.Entity.Booking;
import Train.Ticket.Booking.System.Backend.Entity.BookingPassenger;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookingPassengerRepository
        extends JpaRepository<BookingPassenger, Long> {

    void deleteByBookingId(Long bookingId);
}

