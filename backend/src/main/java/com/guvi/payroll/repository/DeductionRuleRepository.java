package com.guvi.payroll.repository;

import com.guvi.payroll.entity.DeductionRule;
import com.guvi.payroll.model.DeductionType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface DeductionRuleRepository extends JpaRepository<DeductionRule, Long> {
    Optional<DeductionRule> findByDeductionTypeAndApplicableFromLessThanEqual(
            DeductionType deductionType, LocalDate date);
    
    List<DeductionRule> findByApplicableFromLessThanEqual(LocalDate date);
}
