package com.guvi.payroll.controller;

import com.guvi.payroll.dto.SalaryStructureDTO;
import com.guvi.payroll.entity.SalaryStructure;
import com.guvi.payroll.entity.User;
import com.guvi.payroll.repository.SalaryStructureRepository;
import com.guvi.payroll.repository.UserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/salary-structures")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SalaryStructureController {

    private final SalaryStructureRepository structureRepository;
    private final UserRepository userRepository;

    @PostMapping
    public ResponseEntity<SalaryStructureDTO> createStructure(@Valid @RequestBody SalaryStructureDTO dto) {
        User employee = userRepository.findById(dto.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        SalaryStructure structure = SalaryStructure.builder()
                .employee(employee)
                .basicSalary(dto.getBasicSalary())
                .hra(dto.getHra())
                .da(dto.getDa())
                .specialAllowance(dto.getSpecialAllowance())
                .bonus(dto.getBonus())
                .lta(dto.getLta())
                .effectiveFrom(dto.getEffectiveFrom())
                .effectiveTo(dto.getEffectiveTo())
                .build();
        
        structure = structureRepository.save(structure);
        dto.setId(structure.getId());
        return ResponseEntity.ok(dto);
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<SalaryStructureDTO> getByEmployee(@PathVariable Long employeeId) {
        User employee = userRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
        
        return structureRepository.findByEmployee(employee)
                .map(s -> ResponseEntity.ok(convertToDTO(s)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    public ResponseEntity<List<SalaryStructureDTO>> getAllStructures(@RequestParam(required = false) String department) {
        List<SalaryStructure> list = (department != null) 
                ? structureRepository.findByEmployeeDepartment(department) 
                : structureRepository.findAll();
        
        return ResponseEntity.ok(list.stream().map(this::convertToDTO).collect(Collectors.toList()));
    }

    private SalaryStructureDTO convertToDTO(SalaryStructure s) {
        return SalaryStructureDTO.builder()
                .id(s.getId())
                .employeeId(s.getEmployee().getId())
                .employeeName(s.getEmployee().getName())
                .employeeCode(s.getEmployee().getEmployeeCode())
                .basicSalary(s.getBasicSalary())
                .hra(s.getHra())
                .da(s.getDa())
                .specialAllowance(s.getSpecialAllowance())
                .bonus(s.getBonus())
                .lta(s.getLta())
                .effectiveFrom(s.getEffectiveFrom())
                .effectiveTo(s.getEffectiveTo())
                .build();
    }
}
