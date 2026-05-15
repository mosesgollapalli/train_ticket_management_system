//package Train.Ticket.Booking.System.Backend.config;
//import Train.Ticket.Booking.System.Backend.Service.CustomUserDetailsService;
//import Train.Ticket.Booking.System.Backend.util.JWTUtil;
//import jakarta.servlet.FilterChain;
//import jakarta.servlet.ServletException;
//import jakarta.servlet.http.HttpServletRequest;
//import jakarta.servlet.http.HttpServletResponse;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
//import org.springframework.security.core.context.SecurityContextHolder;
//import org.springframework.security.core.userdetails.UserDetails;
//import org.springframework.stereotype.Component;
//import org.springframework.web.filter.OncePerRequestFilter;
//import java.io.IOException;
//@Component
//public class JwTFilter extends OncePerRequestFilter {
//    @Autowired
//    private JWTUtil jwtUtil;
//    @Autowired
//    private CustomUserDetailsService userDetailsService;
//    @Override
//    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
//
//        String header = request.getHeader("Authorization");
//
//        if (header != null && header.startsWith("Bearer ")) {
//            String token = header.substring(7);
//
//            if (jwtUtil.isTokenValid(token)) {
//                String username = jwtUtil.extractUsername(token);
//
//                // Load UserDetails from database (includes roles with ROLE_ prefix)
//                UserDetails userDetails = userDetailsService.loadUserByUsername(username);
//
//                // Create authentication token with the loaded UserDetails
//                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
//                        userDetails, null, userDetails.getAuthorities());
//
//                SecurityContextHolder.getContext().setAuthentication(authToken);
//
//                // Optional: Print for debugging
//                System.out.println("Authenticated user: " + username + " with authorities: " + userDetails.getAuthorities());
//            }
//        }
//        filterChain.doFilter(request, response);
//    }
//}

package Train.Ticket.Booking.System.Backend.config;

import Train.Ticket.Booking.System.Backend.Service.CustomUserDetailsService;
import Train.Ticket.Booking.System.Backend.util.JWTUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwTFilter extends OncePerRequestFilter {

    @Autowired
    private JWTUtil jwtUtil;

    @Autowired
    private CustomUserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        String header = request.getHeader("Authorization");

        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7);

            if (jwtUtil.isTokenValid(token)) {
                String username = jwtUtil.extractUsername(token);
                Long userId = jwtUtil.extractUserId(token); // 👈 Extract userId

                // Load UserDetails from database (includes roles with ROLE_ prefix)
                UserDetails userDetails = userDetailsService.loadUserByUsername(username);

                // Create authentication token with the loaded UserDetails
                UsernamePasswordAuthenticationToken authToken =
                        new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());

                // 👈 Attach userId to Authentication details so controllers can access it
                authToken.setDetails(userId);

                SecurityContextHolder.getContext().setAuthentication(authToken);

                System.out.println("Authenticated user: " + username + ", ID: " + userId + ", authorities: " + userDetails.getAuthorities());
            }
        }

        filterChain.doFilter(request, response);
    }
}
