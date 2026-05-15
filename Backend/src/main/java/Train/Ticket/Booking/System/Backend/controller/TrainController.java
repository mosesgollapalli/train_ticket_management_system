package Train.Ticket.Booking.System.Backend.controller;

import Train.Ticket.Booking.System.Backend.Entity.Booking;
import Train.Ticket.Booking.System.Backend.Entity.BookingPassenger;
import Train.Ticket.Booking.System.Backend.Entity.Train;
import Train.Ticket.Booking.System.Backend.Service.BookingService;
import Train.Ticket.Booking.System.Backend.Service.TrainService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/trains")
@CrossOrigin("http://localhost:5173/")
public class TrainController {
    @Autowired
    private TrainService trainService;
    @Autowired
    private BookingService bookingService;
    @PostMapping
    public String addTrain(@RequestBody Train train){
        trainService.addTrain(train);
        return "Train Details Added Succesfully";
    }

    @GetMapping
    public List<Train> getAllTrains() {
        return trainService.getAllTrains();
    }

    @PutMapping("/{id}")
    public Train updateTrain(@PathVariable Long id, @RequestBody Train train) {
        return trainService.updateTrain(id, train);
    }

    @DeleteMapping("/{id}")
    public String deleteTrain(@PathVariable Long id) {
        trainService.deleteTrain(id);
        return "Deleted Successfully";
    }
    // View all bookings
    @GetMapping("/bookings")
    public List<Booking> allBookings() {
        return bookingService.getAllBookings();
    }

    // View passengers for a booking
    @GetMapping("/bookings/{id}/passengers")
    public List<BookingPassenger> getPassengers(@PathVariable Long id) {
        return bookingService.getPassengersByBooking(id);
    }

    // Confirm booking
    @PutMapping("/bookings/{id}/confirm")
    public String confirmBooking(@PathVariable Long id) {
        return bookingService.confirmBooking(id);
    }
}
