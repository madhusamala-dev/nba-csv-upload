import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Upload, FileText, AlertCircle } from 'lucide-react';
import { Course } from '@/types/course';

interface CSVUploaderProps {
  onDataUpload: (courses: Course[]) => void;
}

export const CSVUploader = ({ onDataUpload }: CSVUploaderProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parseCSV = (csvText: string): Course[] => {
    const lines = csvText.trim().split('\n');
    if (lines.length < 2) {
      throw new Error('CSV file must contain at least a header row and one data row');
    }

    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    
    // Expected headers
    const expectedHeaders = ['course', 'po1', 'po2', 'po3', 'po4', 'po5', 'po6', 'po7', 'po8', 'po9', 'po10', 'po11', 'po12'];
    
    // Validate headers
    const missingHeaders = expectedHeaders.filter(header => !headers.includes(header));
    if (missingHeaders.length > 0) {
      throw new Error(`Missing required columns: ${missingHeaders.join(', ')}`);
    }

    const courses: Course[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      
      if (values.length !== headers.length) {
        throw new Error(`Row ${i + 1}: Expected ${headers.length} columns, got ${values.length}`);
      }

      const courseData: Partial<Course> = { id: Date.now().toString() + i };
      
      headers.forEach((header, index) => {
        const value = values[index];
        
        if (header === 'course') {
          courseData.courseCode = value;
        } else if (header.startsWith('po')) {
          // Handle empty values or values that should be treated as "no value"
          if (value === '' || value.toLowerCase() === 'na' || value.toLowerCase() === 'n/a' || value === '-') {
            (courseData as Record<string, number>)[header] = 0;
          } else {
            const numValue = parseFloat(value);
            if (isNaN(numValue) || (numValue !== 0 && (numValue < 1.0 || numValue > 3.0))) {
              throw new Error(`Row ${i + 1}, ${header.toUpperCase()}: Value "${value}" must be between 1.0 and 3.0, or empty/NA for no value`);
            }
            (courseData as Record<string, number>)[header] = numValue === 0 ? 0 : Math.round(numValue * 10) / 10;
          }
        }
      });

      courses.push(courseData as Course);
    }

    return courses;
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.csv')) {
      setError('Please upload a CSV file');
      return;
    }

    setIsUploading(true);
    setError(null);
    setSuccess(null);

    try {
      const text = await file.text();
      const courses = parseCSV(text);
      
      onDataUpload(courses);
      setSuccess(`Successfully uploaded ${courses.length} courses from CSV file`);
      
      // Clear the file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse CSV file');
    } finally {
      setIsUploading(false);
    }
  };

  const downloadSampleCSV = () => {
    const sampleData = [
      'Course,PO1,PO2,PO3,PO4,PO5,PO6,PO7,PO8,PO9,PO10,PO11,PO12',
      'C111,3.0,2.5,,2.8,2.0,,3.0,2.3,,2.9,2.1,2.6',
      'C112,2.4,,2.2,1.8,2.7,2.1,,2.9,2.3,,2.8,3.0',
      'C113,,2.1,2.9,2.4,,2.8,2.2,,2.6,2.0,,1.8'
    ].join('\n');

    const blob = new Blob([sampleData], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'course-po-matrix-sample.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Card className="w-full mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          CSV File Upload
        </CardTitle>
        <CardDescription>
          Upload a CSV file with course data to populate the Course-PO Matrix. 
          The file should contain columns: Course, PO1, PO2, PO3, PO4, PO5, PO6, PO7, PO8, PO9, PO10, PO11, PO12
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <Input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                disabled={isUploading}
                className="cursor-pointer"
              />
            </div>
            <Button
              variant="outline"
              onClick={downloadSampleCSV}
              className="flex items-center gap-2"
            >
              <FileText className="h-4 w-4" />
              Download Sample
            </Button>
          </div>

          {isUploading && (
            <div className="text-sm text-muted-foreground">
              Uploading and processing CSV file...
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-md">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          )}

          {success && (
            <div className="text-sm text-green-600 bg-green-50 p-3 rounded-md">
              {success}
            </div>
          )}

          <div className="text-xs text-muted-foreground">
            <strong>CSV Format Requirements:</strong>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>First row must contain headers: Course, PO1, PO2, PO3, PO4, PO5, PO6, PO7, PO8, PO9, PO10, PO11, PO12</li>
              <li>Course column should contain course codes (e.g., C111, C112)</li>
              <li>PO values must be decimal numbers between 1.0 and 3.0</li>
              <li><strong>For no value:</strong> Leave cell empty, use "NA", "N/A", or "-"</li>
              <li>Empty PO cells will display the PO name (e.g., "PO1", "PO2")</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};