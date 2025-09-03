package com.collexus.backend.admissions.dto;

import lombok.Data;
import lombok.Builder;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CourseBranchResponse {
    private String courseCode;
    private String courseName;
    private List<BranchResponse> branches;
    
    // Manual getters and setters since Lombok isn't working
    public String getCourseCode() { return courseCode; }
    public void setCourseCode(String courseCode) { this.courseCode = courseCode; }
    public String getCourseName() { return courseName; }
    public void setCourseName(String courseName) { this.courseName = courseName; }
    public List<BranchResponse> getBranches() { return branches; }
    public void setBranches(List<BranchResponse> branches) { this.branches = branches; }
    
    // Builder method for compatibility
    public static CourseBranchResponseBuilder builder() {
        return new CourseBranchResponseBuilder();
    }
    
    public static class CourseBranchResponseBuilder {
        private String courseCode;
        private String courseName;
        private List<BranchResponse> branches;
        
        public CourseBranchResponseBuilder courseCode(String courseCode) { this.courseCode = courseCode; return this; }
        public CourseBranchResponseBuilder courseName(String courseName) { this.courseName = courseName; return this; }
        public CourseBranchResponseBuilder branches(List<BranchResponse> branches) { this.branches = branches; return this; }
        
        public CourseBranchResponse build() {
            CourseBranchResponse response = new CourseBranchResponse();
            response.setCourseCode(courseCode);
            response.setCourseName(courseName);
            response.setBranches(branches);
            return response;
        }
    }
    
    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class BranchResponse {
        private String branchCode;
        private String branchName;
        private Boolean hasIntermediate;
        private Integer maxSemesters;
        
        // Manual getters and setters since Lombok isn't working
        public String getBranchCode() { return branchCode; }
        public void setBranchCode(String branchCode) { this.branchCode = branchCode; }
        public String getBranchName() { return branchName; }
        public void setBranchName(String branchName) { this.branchName = branchName; }
        public Boolean getHasIntermediate() { return hasIntermediate; }
        public void setHasIntermediate(Boolean hasIntermediate) { this.hasIntermediate = hasIntermediate; }
        public Integer getMaxSemesters() { return maxSemesters; }
        public void setMaxSemesters(Integer maxSemesters) { this.maxSemesters = maxSemesters; }
        
        // Builder method for compatibility
        public static BranchResponseBuilder builder() {
            return new BranchResponseBuilder();
        }
        
        public static class BranchResponseBuilder {
            private String branchCode;
            private String branchName;
            private Boolean hasIntermediate;
            private Integer maxSemesters;
            
            public BranchResponseBuilder branchCode(String branchCode) { this.branchCode = branchCode; return this; }
            public BranchResponseBuilder branchName(String branchName) { this.branchName = branchName; return this; }
            public BranchResponseBuilder hasIntermediate(Boolean hasIntermediate) { this.hasIntermediate = hasIntermediate; return this; }
            public BranchResponseBuilder maxSemesters(Integer maxSemesters) { this.maxSemesters = maxSemesters; return this; }
            
            public BranchResponse build() {
                BranchResponse response = new BranchResponse();
                response.setBranchCode(branchCode);
                response.setBranchName(branchName);
                response.setHasIntermediate(hasIntermediate);
                response.setMaxSemesters(maxSemesters);
                return response;
            }
        }
    }
}
