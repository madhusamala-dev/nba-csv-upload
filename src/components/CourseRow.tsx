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
  const [tempInputValues, setTempInputValues] = useState<Record<string, string>>({});

  const handleEdit = () => {
    setIsEditing(true);
    setEditValues(course);
    setTempInputValues({});
  };

  const handleSave = () => {
    // Update all fields
    Object.keys(editValues).forEach(key => {
      if (key !== 'id') {
        onUpdate(course.id, key as keyof Course, editValues[key as keyof Course]);
      }
    });
    setIsEditing(false);
    setTempInputValues({});
  };

  const handleCancel = () => {
    setEditValues(course);
    setIsEditing(false);
    setTempInputValues({});
  };

  const handleInputChange = (field: keyof Course, value: string) => {
    if (field === 'courseCode') {
      setEditValues({ ...editValues, [field]: value });
    } else {
      // Store the raw input value for display
      setTempInputValues({ ...tempInputValues, [field]: value });
      
      // Only update the actual value if it's valid
      const numValue = parseFloat(value);
      if (!isNaN(numValue) && numValue >= 1.0 && numValue <= 3.0) {
        const roundedValue = Math.round(numValue * 10) / 10;
        setEditValues({ ...editValues, [field]: roundedValue });
      }
      // Allow empty string or partial inputs during typing
      else if (value === '' || value === '.' || /^\d*\.?\d*$/.test(value)) {
        // Don't update editValues, just keep the temp input
      }
    }
  };

  const getDisplayValue = (field: keyof Course) => {
    // Use temp input value if available, otherwise use the actual value
    if (tempInputValues[field] !== undefined) {
      return tempInputValues[field];
    }
    return editValues[field].toString();
  };

  const getValueColor = (value: number) => {
    if (value >= 2.5) return 'bg-green-100 text-green-800';
    if (value >= 2.0) return 'bg-yellow-100 text-yellow-800';
    if (value >= 1.5) return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };

  const hasValue = (value: number) => {
    return value > 0;
  };

  const getPOLabel = (field: keyof Course) => {
    return field.toUpperCase();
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
              value={getDisplayValue(field)}
              onChange={(e) => handleInputChange(field, e.target.value)}
              className="w-20 text-center"
              placeholder="1.0-3.0"
            />
          ) : (
            <span className={`inline-flex items-center justify-center w-12 h-8 rounded-full text-sm font-medium ${
              hasValue(course[field]) 
                ? getValueColor(course[field]) 
                : 'bg-gray-100 text-gray-600 border border-gray-300'
            }`}>
              {hasValue(course[field]) ? course[field].toFixed(1) : getPOLabel(field)}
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