package Train.Ticket.Booking.System.Backend.controller;

import Train.Ticket.Booking.System.Backend.Entity.*;
import Train.Ticket.Booking.System.Backend.Repository.BookingPassengerRepository;
import Train.Ticket.Booking.System.Backend.Repository.BookingRepository;
import Train.Ticket.Booking.System.Backend.Repository.PaymentRepository;
import Train.Ticket.Booking.System.Backend.Service.BookingService;
import Train.Ticket.Booking.System.Backend.Repository.TrainRepository;
import Train.Ticket.Booking.System.Backend.Service.UserService;
import Train.Ticket.Booking.System.Backend.util.JWTUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/user")
@CrossOrigin("http://localhost:5173/")
public class UserController {
    @Autowired
    private UserService userService;

    @Autowired
    private TrainRepository trainRepo;

    @Autowired
    private BookingService bookingService;

    @Autowired
    private BookingPassengerRepository bookingPassengerRepository;

    @Autowired
    BookingRepository bookingRepository;

    @Autowired
    PaymentRepository paymentRepository;

    @Autowired
    private JWTUtil jwtUtil;

    @GetMapping("/search")
    public List<Train> searchTrains(
            @RequestParam String source,
            @RequestParam String destination,
            @RequestParam LocalDate date   // ✅ FIX
    ) {
        return trainRepo
                .findBySourceStationIgnoreCaseAndDestinationStationIgnoreCaseAndDate(
                        source, destination, date
                );
    }




    // 2️⃣ Create booking
    @PostMapping("/bookings")
    public Booking createBooking(HttpServletRequest req, @RequestBody Booking booking) {
        String token = req.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token); // get user id from token
        return bookingService.createBooking(userId, booking);
    }

    // 3️⃣ Add passengers
    @PostMapping("/bookings/{id}/passengers")
    public String addPassengers(@PathVariable Long id, @RequestBody List<BookingPassenger> passengers) {
        bookingService.addPassengers(id, passengers);
        return "Passengers added";
    }

    // 4️⃣ Make payment
//    @PostMapping("/payments")
//    public Payment makePayment(@RequestBody Payment payment) {
//        return bookingService.makePayment(payment);
//    }
    @PostMapping("/payments/{bookingId}")
    public Payment makePayment(
            @PathVariable Long bookingId,
            @RequestParam String paymentMode
    ) {
        return bookingService.makePayment(bookingId, paymentMode);
    }


    // 5️⃣ View my tickets
//    @GetMapping("/tickets")
//    public List<TicketData> viewTickets(HttpServletRequest req) {
//        String token = req.getHeader("Authorization").substring(7);
//        Long userId = jwtUtil.extractUserId(token);
//        return bookingService.getTickets(userId);
//    }
    @GetMapping("/tickets")
    public List<TicketData> viewTickets(HttpServletRequest req) {

        String auth = req.getHeader("Authorization");
        System.out.println("AUTH HEADER = " + auth);

        String token = auth.substring(7);
        Long userId = jwtUtil.extractUserId(token);

        System.out.println("USER ID = " + userId);

        return bookingService.getTickets(userId);
    }

    @GetMapping("/profile")
    public User getUserProfile(HttpServletRequest request) {

        String auth = request.getHeader("Authorization");
        String token = auth.substring(7);

        Long userId = jwtUtil.extractUserId(token);

        return userService.getUserProfileById(userId);
    }


    @DeleteMapping("/bookings/{bookingId}/cancel")
    public String cancelBooking(
            @PathVariable Long bookingId,
            HttpServletRequest request
    ) {
        String token = request.getHeader("Authorization").substring(7);
        Long userId = jwtUtil.extractUserId(token);

        bookingService.cancelBooking(bookingId, userId);
        return "Ticket cancelled successfully";
    }


}

