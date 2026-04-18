package com.guvi.payroll.controller;

import com.guvi.payroll.entity.SalaryStructure;
import com.guvi.payroll.entity.User;
import com.guvi.payroll.model.Role;
import com.guvi.payroll.repository.SalaryStructureRepository;
import com.guvi.payroll.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/seed")
@RequiredArgsConstructor
public class SeedController {

    private final UserRepository userRepository;
    private final SalaryStructureRepository structureRepository;
    private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @PostMapping
    public ResponseEntity<String> seedData() {
        structureRepository.deleteAll(); // Clear dependencies first
        userRepository.deleteAll();

        String pass = passwordEncoder.encode("password123");
        User hr = User.builder().name("HR Admin").email("hr@guvi.in").employeeCode("HR001").password(pass).role(Role.HR_MANAGER).department("HR").build();
        User finance = User.builder().name("Finance Head").email("finance@guvi.in").employeeCode("FIN001").password(pass).role(Role.FINANCE).department("Finance").build();
        User admin = User.builder().name("Super Admin").email("admin@guvi.in").employeeCode("ADM001").password(pass).role(Role.ADMIN).department("IT").build();
        
        userRepository.save(hr);
        userRepository.save(finance);
        userRepository.save(admin);

        User emp1 = User.builder().name("John Doe").email("john@gmail.com").employeeCode("EMP001").password(pass).role(Role.EMPLOYEE).department("Engineering").joiningDate(LocalDate.now().minusYears(1)).build();
        User emp2 = User.builder().name("Sarah Smith").email("sarah@gmail.com").employeeCode("EMP002").password(pass).role(Role.EMPLOYEE).department("Engineering").joiningDate(LocalDate.now().minusYears(1)).build();
        
        userRepository.save(emp1);
        userRepository.save(emp2);

        structureRepository.save(SalaryStructure.builder()
                .employee(emp1).basicSalary(new BigDecimal("30000")).hra(new BigDecimal("15000")).da(new BigDecimal("5000")).specialAllowance(new BigDecimal("10000")).effectiveFrom(LocalDate.now().minusYears(1)).build());
        
        structureRepository.save(SalaryStructure.builder()
                .employee(emp2).basicSalary(new BigDecimal("25000")).hra(new BigDecimal("12500")).da(new BigDecimal("4000")).specialAllowance(new BigDecimal("5000")).effectiveFrom(LocalDate.now().minusYears(1)).build());

        return ResponseEntity.ok("Seeded HR, Finance, Admin and 2 Employees with Salary Structures");
    }
}
