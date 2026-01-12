import React from 'react';
import type { ICellRendererParams } from 'ag-grid-community';

export const StatusCellRenderer: React.FC<ICellRendererParams> = (params) => {
  const status = params.value as string;
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 border border-green-200';
      case 'Inactive':
        return 'bg-gray-100 text-gray-800 border border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'Inactive':
        return (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
      {getStatusIcon(status)}
      <span className="ml-2">{status}</span>
    </span>
  );
};

export const PerformanceCellRenderer: React.FC<ICellRendererParams> = (params) => {
  const performance = params.value as number;
  
  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 80) return 'bg-blue-500';
    if (score >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getPerformanceBgColor = (score: number) => {
    if (score >= 90) return 'bg-green-50';
    if (score >= 80) return 'bg-blue-50';
    if (score >= 70) return 'bg-yellow-50';
    return 'bg-red-50';
  };

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-300 ${getPerformanceColor(performance)}`}
            style={{ width: `${performance}%` }}
          />
        </div>
      </div>
      <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold ${getPerformanceBgColor(performance)} border-2 border-white shadow-sm`}>
        {performance}
      </div>
    </div>
  );
};

export const SalaryCellRenderer: React.FC<ICellRendererParams> = (params) => {
  const salary = params.value as number;
  
  return (
    <div className="font-medium text-gray-900">
      ${salary.toLocaleString()}
    </div>
  );
};

export const SkillsCellRenderer: React.FC<ICellRendererParams> = (params) => {
  const skills = params.value as string[];
  
  return (
    <div className="flex flex-wrap gap-1 items-center">
      {skills.slice(0, 2).map((skill, index) => (
        <span
          key={index}
          className="inline-flex items-center px-2 py-2 my-1 rounded text-xs font-medium bg-gray-100 text-gray-700"
        >
          {skill}
        </span>
      ))}
      {skills.length > 2 && (
        <span className="inline-flex items-center px-2 py-2 my-1 rounded text-xs font-medium bg-gray-100 text-gray-500">
          +{skills.length - 2}
        </span>
      )}
    </div>
  );
};

export const NameCellRenderer: React.FC<ICellRendererParams> = (params) => {
  const firstName = params.data?.firstName || '';
  const lastName = params.data?.lastName || '';
  const email = params.data?.email;
  const fullName = `${firstName} ${lastName}`.trim();
  
  return (
    <div className="flex items-center justify-start">
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-medium mr-3">
        {firstName.charAt(0)}{lastName.charAt(0)}
      </div>
      <div className='flex flex-col'>
        <div className="font-medium text-gray-900">{fullName}</div>
        <div className="text-xs text-gray-500">{email}</div>
      </div>
    </div>
  );
};
