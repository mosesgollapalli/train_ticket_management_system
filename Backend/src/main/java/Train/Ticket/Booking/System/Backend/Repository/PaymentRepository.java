package Train.Ticket.Booking.System.Backend.Repository;

import Train.Ticket.Booking.System.Backend.Entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository
        extends JpaRepository<Payment, Long> {

    void deleteByBookingId(Long bookingId);
}

