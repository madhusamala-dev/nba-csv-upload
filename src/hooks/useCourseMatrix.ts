import { useState } from 'react';
import { Course } from '@/types/course';

export const useCourseMatrix = () => {
  const [courses, setCourses] = useState<Course[]>([
    {
      id: '1',
      courseCode: 'C111',
      po1: 3.0,
      po2: 2.5,
      po3: 1.2,
      po4: 2.8,
      po5: 2.0,
      po6: 1.5,
      po7: 3.0,
      po8: 2.3,
      po9: 1.7,
      po10: 2.9,
      po11: 2.1,
      po12: 2.6
    },
    {
      id: '2',
      courseCode: 'C112',
      po1: 2.4,
      po2: 3.0,
      po3: 2.2,
      po4: 1.8,
      po5: 2.7,
      po6: 2.1,
      po7: 1.5,
      po8: 2.9,
      po9: 2.3,
      po10: 1.6,
      po11: 2.8,
      po12: 3.0
    },
    {
      id: '3',
      courseCode: 'C113',
      po1: 1.3,
      po2: 2.1,
      po3: 2.9,
      po4: 2.4,
      po5: 1.7,
      po6: 2.8,
      po7: 2.2,
      po8: 1.9,
      po9: 2.6,
      po10: 2.0,
      po11: 1.4,
      po12: 1.8
    }
  ]);

  const addCourse = () => {
    const newCourse: Course = {
      id: Date.now().toString(),
      courseCode: `C${(courses.length + 111).toString()}`,
      po1: 1.0,
      po2: 1.0,
      po3: 1.0,
      po4: 1.0,
      po5: 1.0,
      po6: 1.0,
      po7: 1.0,
      po8: 1.0,
      po9: 1.0,
      po10: 1.0,
      po11: 1.0,
      po12: 1.0
    };
    setCourses([...courses, newCourse]);
  };

  const deleteCourse = (id: string) => {
    setCourses(courses.filter(course => course.id !== id));
  };

  const updateCourse = (id: string, field: keyof Course, value: string | number) => {
    setCourses(courses.map(course => {
      if (course.id === id) {
        if (field === 'courseCode') {
          return { ...course, [field]: value as string };
        } else {
          // Validate PO values (1.0-3.0)
          const numValue = typeof value === 'string' ? parseFloat(value) : value;
          if (!isNaN(numValue) && numValue >= 1.0 && numValue <= 3.0) {
            // Round to 1 decimal place
            const roundedValue = Math.round(numValue * 10) / 10;
            return { ...course, [field]: roundedValue };
          }
        }
      }
      return course;
    }));
  };

  const uploadCourses = (uploadedCourses: Course[]) => {
    setCourses(uploadedCourses);
  };

  const clearAllCourses = () => {
    setCourses([]);
  };

  return {
    courses,
    addCourse,
    deleteCourse,
    updateCourse,
    uploadCourses,
    clearAllCourses
  };
};