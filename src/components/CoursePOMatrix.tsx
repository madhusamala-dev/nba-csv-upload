import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Trash } from 'lucide-react';
import { CourseRow } from './CourseRow';
import { CSVUploader } from './CSVUploader';
import { useCourseMatrix } from '@/hooks/useCourseMatrix';

export const CoursePOMatrix = () => {
  const { courses, addCourse, deleteCourse, updateCourse, uploadCourses, clearAllCourses } = useCourseMatrix();

  return (
    <div className="space-y-6">
      {/* CSV Upload Section */}
      <CSVUploader onDataUpload={uploadCourses} />

      {/* Course-PO Matrix Table */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">3.1.1 Course-PO Matrix</CardTitle>
          <CardDescription>
            Program Outcomes (PO) mapping for each course. Values range from 1.0 to 3.0 (decimal values allowed).
            If a course doesn't have a value for a PO, it will display the PO name (e.g., "PO1", "PO2").
            Upload a CSV file or manually add courses using the buttons below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex gap-2">
            <Button onClick={addCourse} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Course
            </Button>
            {courses.length > 0 && (
              <Button 
                variant="outline" 
                onClick={clearAllCourses} 
                className="flex items-center gap-2 text-red-600 hover:text-red-700"
              >
                <Trash className="h-4 w-4" />
                Clear All
              </Button>
            )}
          </div>
          
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-semibold">Course</TableHead>
                  <TableHead className="text-center font-semibold">PO1</TableHead>
                  <TableHead className="text-center font-semibold">PO2</TableHead>
                  <TableHead className="text-center font-semibold">PO3</TableHead>
                  <TableHead className="text-center font-semibold">PO4</TableHead>
                  <TableHead className="text-center font-semibold">PO5</TableHead>
                  <TableHead className="text-center font-semibold">PO6</TableHead>
                  <TableHead className="text-center font-semibold">PO7</TableHead>
                  <TableHead className="text-center font-semibold">PO8</TableHead>
                  <TableHead className="text-center font-semibold">PO9</TableHead>
                  <TableHead className="text-center font-semibold">PO10</TableHead>
                  <TableHead className="text-center font-semibold">PO11</TableHead>
                  <TableHead className="text-center font-semibold">PO12</TableHead>
                  <TableHead className="text-center font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((course) => (
                  <CourseRow
                    key={course.id}
                    course={course}
                    onUpdate={updateCourse}
                    onDelete={deleteCourse}
                  />
                ))}
              </TableBody>
            </Table>
          </div>
          
          {courses.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No courses added yet. Upload a CSV file or click "Add Course" to get started.
            </div>
          )}
          
          <div className="mt-6 p-4 bg-muted rounded-lg">
            <h4 className="font-semibold mb-2">PO Value Legend:</h4>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-8 h-6 rounded-full text-xs font-medium bg-red-100 text-red-800">1.0</span>
                <span>Low (1.0-1.4)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-8 h-6 rounded-full text-xs font-medium bg-orange-100 text-orange-800">1.5</span>
                <span>Medium-Low (1.5-1.9)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-8 h-6 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">2.0</span>
                <span>Medium (2.0-2.4)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-8 h-6 rounded-full text-xs font-medium bg-green-100 text-green-800">2.5</span>
                <span>High (2.5-3.0)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-8 h-6 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-300">PO1</span>
                <span>No Value</span>
              </div>
            </div>
            <div className="mt-3 text-xs text-muted-foreground">
              <strong>Validation Rules:</strong> PO values must be between 1.0 and 3.0 (inclusive), or empty for no value. 
              Decimal values are allowed (e.g., 2.1, 2.9). Empty cells will display the PO name.
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};