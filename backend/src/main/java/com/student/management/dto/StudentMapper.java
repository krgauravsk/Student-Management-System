package com.student.management.dto;

import com.student.management.entity.Student;

public class StudentMapper {

    public static StudentDto mapToStudentDto(Student student) {
        return StudentDto.builder()
                .id(student.getId())
                .name(student.getName())
                .email(student.getEmail())
                .phone(student.getPhone())
                .course(student.getCourse())
                .build();
    }

    public static Student mapToStudent(StudentDto studentDto) {
        return Student.builder()
                .id(studentDto.getId())
                .name(studentDto.getName())
                .email(studentDto.getEmail())
                .phone(studentDto.getPhone())
                .course(studentDto.getCourse())
                .build();
    }
}
