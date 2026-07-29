package com.example.employee_api.controller;

import com.example.employee_api.dto.EmployeeDTO;
import com.example.employee_api.model.Employee;
import com.example.employee_api.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "*")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    // Get all employees
    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    // Get employee by ID
    @GetMapping("/{id}")
    public Employee getEmployeeById(@PathVariable Long id) {
        return employeeService.getEmployeeById(id);
    }

    // Create a single employee
//    @PostMapping
//    public Employee createEmployee(@Valid @RequestBody EmployeeDTO employeeDTO) {
//
//        Employee employee = new Employee();
//        employee.setName(employeeDTO.getName());
//        employee.setDepartment(employeeDTO.getDepartment());
//        employee.setSalary(employeeDTO.getSalary());
//
//        return employeeService.createEmployee(employee);
//    }

    // Create multiple employees
    @PostMapping("/bulk")
    public List<Employee> createEmployees(@RequestBody List<EmployeeDTO> employeeDTOList) {

        List<Employee> employees = employeeDTOList.stream()
                .map(dto -> {
                    Employee employee = new Employee();
                    employee.setName(dto.getName());
                    employee.setDepartment(dto.getDepartment());
                    employee.setSalary(dto.getSalary());
                    return employee;
                })
                .toList();

        return employeeService.createEmployees(employees);
    }

    // Update an existing employee
    @PutMapping("/{id}")
    public Employee updateEmployee(@PathVariable Long id,
                                   @Valid @RequestBody EmployeeDTO employeeDTO) {

        Employee employee = new Employee();
        employee.setName(employeeDTO.getName());
        employee.setDepartment(employeeDTO.getDepartment());
        employee.setSalary(employeeDTO.getSalary());

        return employeeService.updateEmployee(id, employee);
    }

    // Delete an employee
    @DeleteMapping("/{id}")
    public String deleteEmployee(@PathVariable Long id) {
        employeeService.deleteEmployee(id);
        return "Employee deleted successfully.";
    }
}