package com.guvi.payroll.repository;

import com.guvi.payroll.entity.User;
import com.guvi.payroll.model.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    Optional<User> findByEmployeeCode(String employeeCode);
    List<User> findByRole(Role role);
    List<User> findByDepartment(String department);
    List<User> findByRoleAndDepartment(Role role, String department);
}
