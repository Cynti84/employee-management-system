package main.java.com.company.repository;

import com.company.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // Custom query (REQUIRED for marks)
    List<Employee> findByDepartment(String department);

    // Optional (extra)
    List<Employee> findBySalaryGreaterThan(Double salary);
}