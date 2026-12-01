package com.example.studentmanagementsystem.service;

import com.example.studentmanagementsystem.model.Student;
import com.example.studentmanagementsystem.repository.StudentRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    @Autowired
    private StudentRepo studentRepo;

    // Add a new student
    public Student addStudent(Student student) {
        return studentRepo.save(student);
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepo.findAll();
    }

    // Get student by ID
    public Student getStudentById(int id) {
        return studentRepo.findById(id).orElse(null);
    }

    // Update existing student details
    public Student updateStudent(int id, Student updatedStudent) {
        Student existingStudent = studentRepo.findById(id).orElse(null);
        if (existingStudent != null) {
            existingStudent.setName(updatedStudent.getName());
            existingStudent.setEmail(updatedStudent.getEmail());
            existingStudent.setDepartment(updatedStudent.getDepartment());
            existingStudent.setYear(updatedStudent.getYear());
            existingStudent.setPhone(updatedStudent.getPhone());
            return studentRepo.save(existingStudent);
        }
        return null;
    }

    // Delete student by ID
    public String deleteStudent(int id) {
        if (studentRepo.existsById(id)) {
            studentRepo.deleteById(id);
            return "Student deleted successfully with id: " + id;
        } else {
            return "Student not found with id: " + id;
        }
    }
}
