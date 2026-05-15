package Train.Ticket.Booking.System.Backend.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name="trains")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Train {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String trainNumber;
    private String trainName;
    private String sourceStation;
    private String destinationStation;
//    private String arrivalTime;
//    private String departureTime;
//    private String date;
private LocalTime arrivalTime;
    private LocalTime departureTime;
    private LocalDate date;
    private Integer totalSeats;
    @Column(name = "fare_per_seat")
    private Double farePerSeat;
    private String type;


}
