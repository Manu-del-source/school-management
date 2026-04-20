import React, { useState } from 'react';
import { UserPlus, Save, ArrowLeft, GraduationCap, Users, Phone, MapPin } from 'lucide-react';

const EnrollmentPortal: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    gender: '',
    grade: '',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    address: '',
    previousSchool: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Student Enrollment</h1>
          <p className="text-gray-500 mt-1 font-medium italic underline decoration-complex-teal/30">Registering for Academic Year 2026/27</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-all border border-gray-200">
            <ArrowLeft size={18} />
            <span>Discard</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2 bg-complex-teal text-white rounded-xl font-bold hover:opacity-90 shadow-md transition-all">
            <Save size={18} />
            <span>Submit Registration</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Section 1: Personal Information */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center space-x-3 mb-8 border-b border-gray-50 pb-4">
              <div className="p-2 bg-teal-50 rounded-lg text-complex-teal"><Users size={20} /></div>
              <h2 className="text-xl font-bold text-gray-800 tracking-tight">Personal Information</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="e.g. Sarah" />
              <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="e.g. Jenkins" />
              <Input label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleChange} />
              <Select 
                label="Gender" 
                name="gender" 
                value={formData.gender} 
                onChange={handleChange}
                options={[
                  { label: 'Select Gender', value: '' },
                  { label: 'Male', value: 'male' },
                  { label: 'Female', value: 'female' },
                  { label: 'Other', value: 'other' }
                ]} 
              />
            </div>
          </div>

          {/* Section 2: Academic Background */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center space-x-3 mb-8 border-b border-gray-50 pb-4">
              <div className="p-2 bg-orange-50 rounded-lg text-complex-coral"><GraduationCap size={20} /></div>
              <h2 className="text-xl font-bold text-gray-800 tracking-tight">Academic Details</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select 
                label="Applying Grade" 
                name="grade" 
                value={formData.grade} 
                onChange={handleChange}
                options={[
                  { label: 'Select Grade', value: '' },
                  { label: 'Grade 9', value: '9' },
                  { label: 'Grade 10', value: '10' },
                  { label: 'Grade 11', value: '11' },
                  { label: 'Grade 12', value: '12' }
                ]} 
              />
              <Input label="Previous Institution" name="previousSchool" value={formData.previousSchool} onChange={handleChange} placeholder="School Name" />
            </div>
          </div>

          {/* Section 3: Contact & Guardian */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center space-x-3 mb-8 border-b border-gray-50 pb-4">
              <div className="p-2 bg-teal-50 rounded-lg text-complex-teal"><Phone size={20} /></div>
              <h2 className="text-xl font-bold text-gray-800 tracking-tight">Guardian & Contact</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Guardian Full Name" name="parentName" value={formData.parentName} onChange={handleChange} placeholder="Full Name" />
              <Input label="Guardian Phone" name="parentPhone" value={formData.parentPhone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
              <div className="md:col-span-2">
                <Input label="Residential Address" name="address" value={formData.address} onChange={handleChange} placeholder="Complete Street Address" />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-complex-dark text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
            <h3 className="text-xl font-bold mb-4 relative z-10">Help & Guidelines</h3>
            <ul className="space-y-4 text-gray-300 text-sm relative z-10">
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 bg-complex-coral rounded-full mt-1.5 shrink-0"></span>
                <span>Ensure all fields marked as mandatory are filled accurately.</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 bg-complex-coral rounded-full mt-1.5 shrink-0"></span>
                <span>Guardian contact is essential for emergency notifications.</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="w-1.5 h-1.5 bg-complex-coral rounded-full mt-1.5 shrink-0"></span>
                <span>Previous school reports will be requested during the interview.</span>
              </li>
            </ul>
            <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-complex-teal opacity-20 rounded-full blur-2xl"></div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="w-16 h-16 bg-teal-50 text-complex-teal rounded-full flex items-center justify-center mx-auto mb-4">
              <UserPlus size={28} />
            </div>
            <h4 className="font-bold text-gray-800">Quick Enrollment</h4>
            <p className="text-gray-500 text-xs mt-2 leading-relaxed italic">
              "Providing precision in student management is our core commitment at Complex Systems."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Input = ({ label, name, value, onChange, placeholder = '', type = 'text' }: any) => (
  <div className="space-y-1.5">
    <label className="text-sm font-bold text-gray-700 tracking-tight">{label}</label>
    <input 
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-complex-teal focus:border-transparent transition-all outline-none text-gray-800 placeholder:text-gray-400 font-medium"
    />
  </div>
);

const Select = ({ label, name, value, onChange, options }: any) => (
  <div className="space-y-1.5">
    <label className="text-sm font-bold text-gray-700 tracking-tight">{label}</label>
    <select 
      name={name}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-complex-teal focus:border-transparent transition-all outline-none text-gray-800 font-medium appearance-none cursor-pointer"
    >
      {options.map((opt: any) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  </div>
);

export default EnrollmentPortal;
