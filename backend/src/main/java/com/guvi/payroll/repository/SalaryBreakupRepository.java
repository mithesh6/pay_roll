package com.guvi.payroll.repository;

import com.guvi.payroll.entity.EmployeePayroll;
import com.guvi.payroll.entity.SalaryBreakup;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SalaryBreakupRepository extends JpaRepository<SalaryBreakup, Long> {
    List<SalaryBreakup> findByEmployeePayroll(EmployeePayroll employeePayroll);
}
