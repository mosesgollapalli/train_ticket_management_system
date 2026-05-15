package Train.Ticket.Booking.System.Backend.Service;

import Train.Ticket.Booking.System.Backend.Entity.Train;
import Train.Ticket.Booking.System.Backend.Repository.TrainRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrainService {
    @Autowired
    private TrainRepository trainRepository;
    public Train addTrain(Train train){
        return trainRepository.save(train);
    }
    public List<Train> getAllTrains(){
        return trainRepository.findAll();
    }
    public Train updateTrain(Long id,Train train){
        Train existing=trainRepository.findById(id).orElse(null);
        if(existing!=null){
            existing.setTrainNumber(train.getTrainNumber());
            existing.setTrainName(train.getTrainName());
            existing.setDate(train.getDate());
            existing.setType(train.getType());
            existing.setSourceStation(train.getSourceStation());
            existing.setDestinationStation(train.getDestinationStation());
            existing.setArrivalTime(train.getArrivalTime());
            existing.setDepartureTime(train.getDepartureTime());
            existing.setTotalSeats(train.getTotalSeats());
            existing.setFarePerSeat(train.getFarePerSeat());
            return trainRepository.save(existing);
        }
        return null;
    }

    public void deleteTrain(Long id){
        trainRepository.deleteById(id);
    }

}
