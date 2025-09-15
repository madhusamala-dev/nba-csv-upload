import { useState } from 'react';
import { Course } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TableCell, TableRow } from '@/components/ui/table';
import { Trash2, Edit, Check, X } from 'lucide-react';

interface CourseRowProps {
  course: Course;
  onUpdate: (id: string, field: keyof Course, value: string | number) => void;
  onDelete: (id: string) => void;
}

export const CourseRow = ({ course, onUpdate, onDelete }: CourseRowProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValues, setEditValues] = useState(course);
  const [inputValues, setInputValues] = useState<Record<string, string>>({});

  const handleEdit = () => {
    setIsEditing(true);
    setEditValues(course);
    // Initialize input values as strings for proper editing
    const poFields = ['po1', 'po2', 'po3', 'po4', 'po5', 'po6', 'po7', 'po8', 'po9', 'po10', 'po11', 'po12'];
    const initialInputs: Record<string, string> = {};
    poFields.forEach(field => {
      initialInputs[field] = course[field as keyof Course].toString();
    });
    setInputValues(initialInputs);
  };

  const handleSave = () => {
    // Validate and update all fields
    const poFields = ['po1', 'po2', 'po3', 'po4', 'po5', 'po6', 'po7', 'po8', 'po9', 'po10', 'po11', 'po12'];
    const finalValues = { ...editValues };
    
    poFields.forEach(field => {
      const inputValue = inputValues[field];
      if (inputValue) {
        const numValue = parseFloat(inputValue);
        if (!isNaN(numValue) && numValue >= 1.0 && numValue <= 3.0) {
          finalValues[field as keyof Course] = Math.round(numValue * 10) / 10;
        }
      }
    });

    // Update all fields
    Object.keys(finalValues).forEach(key => {
      if (key !== 'id') {
        onUpdate(course.id, key as keyof Course, finalValues[key as keyof Course]);
      }
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValues(course);
    setInputValues({});
    setIsEditing(false);
  };

  const handleInputChange = (field: keyof Course, value: string) => {
    if (field === 'courseCode') {
      setEditValues({ ...editValues, [field]: value });
    } else {
      // Store the raw input value for editing
      setInputValues({ ...inputValues, [field]: value });
      
      // Only update editValues if it's a valid number for display purposes
      const numValue = parseFloat(value);
      if (!isNaN(numValue) && numValue >= 1.0 && numValue <= 3.0) {
        const roundedValue = Math.round(numValue * 10) / 10;
        setEditValues({ ...editValues, [field]: roundedValue });
      }
    }
  };

  const getValueColor = (value: number) => {
    if (value >= 2.5) return 'bg-green-100 text-green-800';
    if (value >= 2.0) return 'bg-yellow-100 text-yellow-800';
    if (value >= 1.5) return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };

  const isValidInput = (field: string) => {
    const value = inputValues[field];
    if (!value) return true; // Empty is okay during editing
    const numValue = parseFloat(value);
    return !isNaN(numValue) && numValue >= 1.0 && numValue <= 3.0;
  };

  const poFields: (keyof Course)[] = ['po1', 'po2', 'po3', 'po4', 'po5', 'po6', 'po7', 'po8', 'po9', 'po10', 'po11', 'po12'];

  return (
    <TableRow className="hover:bg-muted/50">
      <TableCell className="font-medium">
        {isEditing ? (
          <Input
            value={editValues.courseCode}
            onChange={(e) => handleInputChange('courseCode', e.target.value)}
            className="w-20"
          />
        ) : (
          course.courseCode
        )}
      </TableCell>
      {poFields.map((field) => (
        <TableCell key={field} className="text-center">
          {isEditing ? (
            <Input
              type="number"
              min="1.0"
              max="3.0"
              step="0.1"
              value={inputValues[field] || editValues[field].toString()}
              onChange={(e) => handleInputChange(field, e.target.value)}
              className={`w-20 text-center ${!isValidInput(field) ? 'border-red-500' : ''}`}
              placeholder="1.0-3.0"
            />
          ) : (
            <span className={`inline-flex items-center justify-center w-12 h-8 rounded-full text-sm font-medium ${getValueColor(course[field])}`}>
              {course[field].toFixed(1)}
            </span>
          )}
        </TableCell>
      ))}
      <TableCell>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button size="sm" variant="outline" onClick={handleSave}>
                <Check className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="outline" onClick={handleCancel}>
                <X className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Button size="sm" variant="outline" onClick={handleEdit}>
                <Edit className="h-4 w-4" />
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                onClick={() => onDelete(course.id)}
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
};