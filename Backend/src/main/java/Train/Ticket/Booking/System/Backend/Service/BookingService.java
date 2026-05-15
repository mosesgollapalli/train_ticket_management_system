package Train.Ticket.Booking.System.Backend.Service;

import Train.Ticket.Booking.System.Backend.Entity.*;
import Train.Ticket.Booking.System.Backend.Repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepo;

    @Autowired
    private BookingPassengerRepository passengerRepo;

    @Autowired
    private PaymentRepository paymentRepo;

    @Autowired
    private TrainRepository trainRepo;




    // Create booking (pending)
    public Booking createBooking(Long userId, Booking booking) {
        booking.setUserId(userId);
        booking.setStatus("PENDING");
        booking.setPnr("PNR" + System.currentTimeMillis());
        return bookingRepo.save(booking);
    }

    // Add passengers
    public void addPassengers(Long bookingId, List<BookingPassenger> passengers) {
        Random random = new Random();
        for (BookingPassenger p : passengers) {
            p.setBookingId(bookingId);
            p.setBerthNumber("B" + (random.nextInt(50) + 1));
            passengerRepo.save(p);
        }
    }

    // Mock payment
    public Payment makePayment(Long bookingId, String paymentMode) {

        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        Train train = trainRepo.findById(booking.getTrainId())
                .orElseThrow(() -> new RuntimeException("Train not found"));

        double amount = booking.getTotalSeats() * train.getFarePerSeat();

        Payment payment = new Payment();
        payment.setBookingId(bookingId);
        payment.setAmount(amount);
        payment.setPaymentMode(paymentMode);
        payment.setStatus("SUCCESS");

        paymentRepo.save(payment);

        booking.setStatus("PAID");
        bookingRepo.save(booking);

        return payment;
    }

//    public Payment makePayment(Payment payment) {
//        payment.setStatus("SUCCESS");
//        paymentRepo.save(payment);
//
//        Booking booking = bookingRepo.findById(payment.getBookingId()).orElse(null);
//        if (booking != null) {
//            booking.setStatus("PAID");
//            bookingRepo.save(booking);
//        }
//
//        return payment;
//    }

    // View tickets
    public List<TicketData> getTickets(Long userId) {
        List<Booking> bookings = bookingRepo.findByUserId(userId);
        List<TicketData> tickets = new ArrayList<>();

        for (Booking b : bookings) {
            TicketData ticket = new TicketData();
            ticket.setBooking(b);

            Train t = trainRepo.findById(b.getTrainId()).orElse(null);
            ticket.setTrain(t);

            List<BookingPassenger> passengers = new ArrayList<>();
            for (BookingPassenger p : passengerRepo.findAll()) {
                if (p.getBookingId().equals(b.getId())) {
                    passengers.add(p);
                }
            }
            ticket.setPassengers(passengers);

            Payment pay = null;
            for (Payment p : paymentRepo.findAll()) {
                if (p.getBookingId().equals(b.getId())) {
                    pay = p;
                    break;
                }
            }
            ticket.setPayment(pay);

            tickets.add(ticket);
        }

        return tickets;
    }

    // Admin confirms booking
    public String confirmBooking(Long bookingId) {
        Booking booking = bookingRepo.findById(bookingId).orElse(null);
        if (booking == null) return "Booking not found";

        if (!"PAID".equals(booking.getStatus())) return "User has not paid yet";

        booking.setStatus("CONFIRMED");
        bookingRepo.save(booking);

        Train t = trainRepo.findById(booking.getTrainId()).orElse(null);
        if (t != null) {
            t.setTotalSeats(t.getTotalSeats() - booking.getTotalSeats());
            trainRepo.save(t);
        }

        return "Booking confirmed";
    }

    public List<Booking> getAllBookings() {
        return bookingRepo.findAll();
    }

    public List<BookingPassenger> getPassengersByBooking(Long bookingId) {
        List<BookingPassenger> passengers = new ArrayList<>();
        for (BookingPassenger p : passengerRepo.findAll()) {
            if (p.getBookingId().equals(bookingId)) {
                passengers.add(p);
            }
        }
        return passengers;
    }

    public void cancelBooking(Long bookingId, Long userId) {

        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        // 🔐 Security check
        if (!booking.getUserId().equals(userId)) {
            throw new RuntimeException("You are not allowed to cancel this booking");
        }

        // ❌ Already cancelled
        if ("CANCELLED".equals(booking.getStatus())) {
            throw new RuntimeException("Booking already cancelled");
        }

        booking.setStatus("CANCELLED");
        bookingRepo.save(booking);

        // Optional: update payment status
        paymentRepo.findAll().forEach(p -> {
            if (p.getBookingId().equals(bookingId)) {
                p.setStatus("REFUND_PENDING");
                paymentRepo.save(p);
            }
        });
    }



}

