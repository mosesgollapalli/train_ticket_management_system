package Train.Ticket.Booking.System.Backend.Entity;

import lombok.Data;

import java.util.List;
@Data
public class TicketData {
    private Booking booking;
    private Train train;
    private List<BookingPassenger> passengers;
    private Payment payment;
}
