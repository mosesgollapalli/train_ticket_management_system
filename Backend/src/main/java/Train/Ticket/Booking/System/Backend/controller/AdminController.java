package Train.Ticket.Booking.System.Backend.controller;


import Train.Ticket.Booking.System.Backend.Entity.User;
import Train.Ticket.Booking.System.Backend.Service.AdminService;
import Train.Ticket.Booking.System.Backend.util.JWTUtil;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
    @CrossOrigin("http://localhost:5173/")
    public class AdminController {

        @Autowired
        private AdminService adminService;

        @Autowired
        private JWTUtil jwtUtil;

        // 🔐 ADMIN PROFILE (from JWT)
// 🔐 ADMIN PROFILE (from JWT using userId)
        @GetMapping("/profile")
        public User adminProfile(HttpServletRequest request) {

            String token = request.getHeader("Authorization").substring(7);

            Long adminId = jwtUtil.extractUserId(token); // ✅ FIX HERE

            return adminService.getAdminProfileById(adminId);
        }


        // 👥 VIEW ALL USERS
        @GetMapping("/users")
        public List<User> getAllUsers() {
            return adminService.getAllUsers();
        }

        // ❌ DELETE USER
        @DeleteMapping("/users/{id}")
        public String deleteUser(@PathVariable Long id) {
            return adminService.deleteUser(id);
        }
    }
