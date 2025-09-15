# NBA Accreditation System - Course-PO Matrix

## MVP Implementation Plan

### Files to Create:
1. **src/pages/Index.tsx** - Main page with Section 3.1 and 3.1.1
2. **src/components/CoursePOMatrix.tsx** - Course-PO Matrix table component
3. **src/components/CourseRow.tsx** - Individual editable course row component
4. **src/types/course.ts** - TypeScript types for course data
5. **src/hooks/useCourseMatrix.ts** - Custom hook for matrix state management

### Features:
- Section 3.1: Curriculum Design Process header
- Section 3.1.1: Course-PO Matrix table
- Table columns: Course, PO1, PO2, PO3, PO4, PO5, PO6, PO7, PO8, PO9, PO10, PO12
- Add new course row functionality
- Delete course row functionality
- Inline editing for all fields
- PO values validation (1-3 range)
- Responsive design with shadcn/ui components

### Implementation Strategy:
- Use React state for data management
- Implement inline editing with input validation
- Use shadcn/ui Table, Button, Input components
- Add proper TypeScript typing
- Include sample data for demonstration