package Train.Ticket.Booking.System.Backend.Service;

import Train.Ticket.Booking.System.Backend.Entity.User;
import Train.Ticket.Booking.System.Backend.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class CustomUserDetailsService implements UserDetailsService {
    @Autowired
    private UserRepository repo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException{
        User user=repo.findByUsername(username)
                .orElseThrow(()->new UsernameNotFoundException("User Not found"));

        return new org.springframework.security.core.userdetails.User(
                user.getUsername(),
                user.getPassword(),
//                List.of(new SimpleGrantedAuthority(user.getRole().name()))
//                List.of(new SimpleGrantedAuthority(user.getRole().name()))
                List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole().name()))
        );


    }


}
