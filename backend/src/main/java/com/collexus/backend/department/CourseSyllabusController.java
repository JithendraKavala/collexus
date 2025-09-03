package com.collexus.backend.department;

import com.collexus.backend.department.dto.CourseSyllabusResponse;
import com.collexus.backend.department.dto.CreateCourseSyllabusRequest;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/admin/courses")
@CrossOrigin(origins = {"http://localhost:3000"})
public class CourseSyllabusController {

    @Autowired
    private CourseRepository courseRepository;
    
    @Autowired
    private BranchRepository branchRepository;
    
    @Autowired
    private DepartmentRepository departmentRepository;
    
    @Autowired
    private ObjectMapper objectMapper;

    @GetMapping("/syllabus")
    public ResponseEntity<List<CourseSyllabusResponse>> getAllCourseSyllabi() {
        try {
            List<Course> courses = courseRepository.findAll();
            
            List<CourseSyllabusResponse> responses = courses.stream()
                .map(this::convertToSyllabusResponse)
                .collect(Collectors.toList());
            
            return ResponseEntity.ok(responses);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/syllabus/{id}")
    public ResponseEntity<CourseSyllabusResponse> getCourseSyllabus(@PathVariable Long id) {
        try {
            Course course = courseRepository.findById(id).orElse(null);
            if (course == null) {
                return ResponseEntity.notFound().build();
            }
            
            CourseSyllabusResponse response = convertToSyllabusResponse(course);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping
    public ResponseEntity<CourseSyllabusResponse> createCourse(@RequestBody CreateCourseSyllabusRequest request) {
        try {
            Course course = new Course();
            course.setTenantKey("demo"); // Set the tenant key
            course.setCode(request.getCode());
            course.setName(request.getName());
            course.setTitle(request.getTitle());
            course.setRegulation(request.getRegulation());
            course.setSemester(request.getSemester());
            course.setBranchId(request.getBranchId());
            course.setDepartmentId(request.getDepartmentId());
            course.setLectures(request.getLectures());
            course.setTutorials(request.getTutorials());
            course.setPracticals(request.getPracticals());
            course.setCredits(request.getCredits());
            course.setDescription(request.getDescription());
            course.setCourseType(request.getCourseType());
            
            // Convert complex objects to JSON strings
            try {
                course.setCourseOutcomes(objectMapper.writeValueAsString(request.getCourseOutcomes()));
                course.setUnits(objectMapper.writeValueAsString(request.getUnits()));
                course.setTextbooks(objectMapper.writeValueAsString(request.getTextbooks()));
                course.setReferenceBooks(objectMapper.writeValueAsString(request.getReferenceBooks()));
            } catch (Exception e) {
                return ResponseEntity.badRequest().build();
            }
            
            Course savedCourse = courseRepository.save(course);
            CourseSyllabusResponse response = convertToSyllabusResponse(savedCourse);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<CourseSyllabusResponse> updateCourse(@PathVariable Long id, @RequestBody CreateCourseSyllabusRequest request) {
        try {
            Course course = courseRepository.findById(id).orElse(null);
            if (course == null) {
                return ResponseEntity.notFound().build();
            }
            
            course.setCode(request.getCode());
            course.setName(request.getName());
            course.setTitle(request.getTitle());
            course.setRegulation(request.getRegulation());
            course.setSemester(request.getSemester());
            course.setBranchId(request.getBranchId());
            course.setDepartmentId(request.getDepartmentId());
            course.setLectures(request.getLectures());
            course.setTutorials(request.getTutorials());
            course.setPracticals(request.getPracticals());
            course.setCredits(request.getCredits());
            course.setDescription(request.getDescription());
            course.setCourseType(request.getCourseType());
            
            // Convert complex objects to JSON strings
            try {
                course.setCourseOutcomes(objectMapper.writeValueAsString(request.getCourseOutcomes()));
                course.setUnits(objectMapper.writeValueAsString(request.getUnits()));
                course.setTextbooks(objectMapper.writeValueAsString(request.getTextbooks()));
                course.setReferenceBooks(objectMapper.writeValueAsString(request.getReferenceBooks()));
            } catch (Exception e) {
                return ResponseEntity.badRequest().build();
            }
            
            Course savedCourse = courseRepository.save(course);
            CourseSyllabusResponse response = convertToSyllabusResponse(savedCourse);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
        try {
            if (!courseRepository.existsById(id)) {
                return ResponseEntity.notFound().build();
            }
            
            courseRepository.deleteById(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    private CourseSyllabusResponse convertToSyllabusResponse(Course course) {
        try {
            // Get branch and department names
            String branchName = "Unknown";
            String departmentName = "Unknown";
            
            try {
                var branch = branchRepository.findById(course.getBranchId()).orElse(null);
                if (branch != null) {
                    branchName = branch.getName();
                }
            } catch (Exception e) {
                // Ignore branch lookup errors
            }
            
            try {
                var department = departmentRepository.findById(course.getDepartmentId()).orElse(null);
                if (department != null) {
                    departmentName = department.getName();
                }
            } catch (Exception e) {
                // Ignore department lookup errors
            }
            
            // Parse JSON fields
            List<CourseSyllabusResponse.CourseOutcome> courseOutcomes = new ArrayList<>();
            List<CourseSyllabusResponse.Unit> units = new ArrayList<>();
            List<String> textbooks = new ArrayList<>();
            List<String> referenceBooks = new ArrayList<>();
            
            try {
                if (course.getCourseOutcomes() != null && !course.getCourseOutcomes().isEmpty()) {
                    courseOutcomes = objectMapper.readValue(course.getCourseOutcomes(), 
                        new TypeReference<List<CourseSyllabusResponse.CourseOutcome>>() {});
                }
            } catch (Exception e) {
                // Ignore parsing errors
            }
            
            try {
                if (course.getUnits() != null && !course.getUnits().isEmpty()) {
                    units = objectMapper.readValue(course.getUnits(), 
                        new TypeReference<List<CourseSyllabusResponse.Unit>>() {});
                }
            } catch (Exception e) {
                // Ignore parsing errors
            }
            
            try {
                if (course.getTextbooks() != null && !course.getTextbooks().isEmpty()) {
                    textbooks = objectMapper.readValue(course.getTextbooks(), 
                        new TypeReference<List<String>>() {});
                }
            } catch (Exception e) {
                // Ignore parsing errors
            }
            
            try {
                if (course.getReferenceBooks() != null && !course.getReferenceBooks().isEmpty()) {
                    referenceBooks = objectMapper.readValue(course.getReferenceBooks(), 
                        new TypeReference<List<String>>() {});
                }
            } catch (Exception e) {
                // Ignore parsing errors
            }
            
            return new CourseSyllabusResponse(
                course.getId(),
                course.getCode(),
                course.getName(),
                course.getTitle(),
                course.getRegulation(),
                course.getSemester(),
                branchName,
                departmentName,
                course.getLectures(),
                course.getTutorials(),
                course.getPracticals(),
                course.getCredits(),
                course.getDescription(),
                course.getCourseType(),
                courseOutcomes,
                units,
                textbooks,
                referenceBooks,
                course.getIsActive(),
                course.getCreatedAt(),
                course.getUpdatedAt()
            );
        } catch (Exception e) {
            // Return a basic response if conversion fails
            return new CourseSyllabusResponse(
                course.getId(),
                course.getCode(),
                course.getName(),
                course.getTitle(),
                course.getRegulation(),
                course.getSemester(),
                "Unknown",
                "Unknown",
                course.getLectures(),
                course.getTutorials(),
                course.getPracticals(),
                course.getCredits(),
                course.getDescription(),
                course.getCourseType(),
                new ArrayList<>(),
                new ArrayList<>(),
                new ArrayList<>(),
                new ArrayList<>(),
                course.getIsActive(),
                course.getCreatedAt(),
                course.getUpdatedAt()
            );
        }
    }
}
