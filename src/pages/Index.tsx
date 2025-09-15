import { CoursePOMatrix } from '@/components/CoursePOMatrix';

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">
            NBA Accreditation System
          </h1>
          <p className="text-lg text-gray-600">
            Engineering College Curriculum Management
          </p>
        </div>

        {/* Section 3.1 */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              3.1 Curriculum Design Process
            </h2>
            <p className="text-gray-600 mb-6">
              This section outlines the systematic approach to curriculum design, 
              including the mapping of courses to Program Outcomes (POs) to ensure 
              comprehensive coverage of learning objectives.
            </p>
            
            {/* Section 3.1.1 - Course-PO Matrix */}
            <CoursePOMatrix />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-500 mt-12">
          <p>NBA Accreditation System - Engineering College Curriculum Management</p>
        </div>
      </div>
    </div>
  );
}