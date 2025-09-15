export interface Course {
  id: string;
  courseCode: string;
  po1: number;
  po2: number;
  po3: number;
  po4: number;
  po5: number;
  po6: number;
  po7: number;
  po8: number;
  po9: number;
  po10: number;
  po11: number;
  po12: number;
}

export interface CourseMatrixProps {
  courses: Course[];
  onUpdateCourse: (id: string, field: keyof Course, value: string | number) => void;
  onDeleteCourse: (id: string) => void;
  onAddCourse: () => void;
}