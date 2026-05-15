package Train.Ticket.Booking.System.Backend.Repository;

import Train.Ticket.Booking.System.Backend.Entity.Train;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface TrainRepository extends JpaRepository<Train, Long> {

    List<Train> findBySourceStationIgnoreCaseAndDestinationStationIgnoreCaseAndDate(
            String sourceStation,
            String destinationStation,
            LocalDate date
    );
}


