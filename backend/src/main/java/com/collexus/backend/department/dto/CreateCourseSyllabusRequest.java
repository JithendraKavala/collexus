package com.collexus.backend.department.dto;

import java.util.List;

public class CreateCourseSyllabusRequest {
    private String code;
    private String name;
    private String title;
    private String regulation;
    private Integer semester;
    private Long branchId;
    private Long departmentId;
    private Integer lectures;
    private Integer tutorials;
    private Integer practicals;
    private Integer credits;
    private String description;
    private String courseType;
    private List<CourseOutcome> courseOutcomes;
    private List<Unit> units;
    private List<String> textbooks;
    private List<String> referenceBooks;

    public CreateCourseSyllabusRequest() {}

    public CreateCourseSyllabusRequest(String code, String name, String title, String regulation,
                                      Integer semester, Long branchId, Long departmentId,
                                      Integer lectures, Integer tutorials, Integer practicals, Integer credits,
                                      String description, String courseType, List<CourseOutcome> courseOutcomes,
                                      List<Unit> units, List<String> textbooks, List<String> referenceBooks) {
        this.code = code;
        this.name = name;
        this.title = title;
        this.regulation = regulation;
        this.semester = semester;
        this.branchId = branchId;
        this.departmentId = departmentId;
        this.lectures = lectures;
        this.tutorials = tutorials;
        this.practicals = practicals;
        this.credits = credits;
        this.description = description;
        this.courseType = courseType;
        this.courseOutcomes = courseOutcomes;
        this.units = units;
        this.textbooks = textbooks;
        this.referenceBooks = referenceBooks;
    }

    // Getters and Setters
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getRegulation() { return regulation; }
    public void setRegulation(String regulation) { this.regulation = regulation; }

    public Integer getSemester() { return semester; }
    public void setSemester(Integer semester) { this.semester = semester; }

    public Long getBranchId() { return branchId; }
    public void setBranchId(Long branchId) { this.branchId = branchId; }

    public Long getDepartmentId() { return departmentId; }
    public void setDepartmentId(Long departmentId) { this.departmentId = departmentId; }

    public Integer getLectures() { return lectures; }
    public void setLectures(Integer lectures) { this.lectures = lectures; }

    public Integer getTutorials() { return tutorials; }
    public void setTutorials(Integer tutorials) { this.tutorials = tutorials; }

    public Integer getPracticals() { return practicals; }
    public void setPracticals(Integer practicals) { this.practicals = practicals; }

    public Integer getCredits() { return credits; }
    public void setCredits(Integer credits) { this.credits = credits; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getCourseType() { return courseType; }
    public void setCourseType(String courseType) { this.courseType = courseType; }

    public List<CourseOutcome> getCourseOutcomes() { return courseOutcomes; }
    public void setCourseOutcomes(List<CourseOutcome> courseOutcomes) { this.courseOutcomes = courseOutcomes; }

    public List<Unit> getUnits() { return units; }
    public void setUnits(List<Unit> units) { this.units = units; }

    public List<String> getTextbooks() { return textbooks; }
    public void setTextbooks(List<String> textbooks) { this.textbooks = textbooks; }

    public List<String> getReferenceBooks() { return referenceBooks; }
    public void setReferenceBooks(List<String> referenceBooks) { this.referenceBooks = referenceBooks; }

    // Inner classes for structured data
    public static class CourseOutcome {
        private String code; // e.g., "CO1"
        private String description; // e.g., "find the Fourier series of periodic signals"
        private String level; // e.g., "K3"

        public CourseOutcome() {}

        public CourseOutcome(String code, String description, String level) {
            this.code = code;
            this.description = description;
            this.level = level;
        }

        public String getCode() { return code; }
        public void setCode(String code) { this.code = code; }

        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }

        public String getLevel() { return level; }
        public void setLevel(String level) { this.level = level; }
    }

    public static class Unit {
        private String number; // e.g., "UNIT - I"
        private String title; // e.g., "Fourier series"
        private List<String> topics; // List of topics covered

        public Unit() {}

        public Unit(String number, String title, List<String> topics) {
            this.number = number;
            this.title = title;
            this.topics = topics;
        }

        public String getNumber() { return number; }
        public void setNumber(String number) { this.number = number; }

        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }

        public List<String> getTopics() { return topics; }
        public void setTopics(List<String> topics) { this.topics = topics; }
    }
}




