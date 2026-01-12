import React, { useState, useMemo, useCallback, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { themeQuartz, type ColDef, type ValueFormatterParams, type GetRowIdParams } from 'ag-grid-community';
import { assessmentData, type Employee } from '../data/assessmentData';
import {
  StatusCellRenderer,
  PerformanceCellRenderer,
  SalaryCellRenderer,
  SkillsCellRenderer,
  NameCellRenderer,
} from './CustomCellRenderers';

import 'ag-grid-community/styles/ag-theme-quartz.css';
import 'ag-grid-community/styles/ag-theme-material.css';

const Dashboard: React.FC = () => {
  const gridRef = useRef<AgGridReact>(null);
  const [rowData] = useState<Employee[]>(assessmentData);
  const [selectedRows, setSelectedRows] = useState<Employee[]>([]);

  /* ---------------- Column Definitions ---------------- */
  const columnDefs: ColDef[] = useMemo(() => [
    {
      headerName: 'Employee',
      cellRenderer: NameCellRenderer,
      minWidth: 280,
      sort: 'asc',
      valueGetter: (params) => `${params.data?.firstName} ${params.data?.lastName}`,
    },
    { field: 'department', filter: 'agTextColumnFilter', minWidth: 140 },
    { field: 'position', minWidth: 200 },
    {
      headerName: 'Status',
      valueGetter: (params) => (params.data?.isActive ? 'Active' : 'Inactive'),
      cellRenderer: StatusCellRenderer,
      filter: 'agTextColumnFilter',
      minWidth: 120,
    },
    {
      headerName: 'Performance',
      valueGetter: (params) => Math.round(params.data?.performanceRating * 20),
      cellRenderer: PerformanceCellRenderer,
      minWidth: 160,
    },
    {
      field: 'salary',
      cellRenderer: SalaryCellRenderer,
      valueFormatter: (p: ValueFormatterParams) => `$${p.value?.toLocaleString()}`,
      minWidth: 130,
    },
    { field: 'location', filter: 'agTextColumnFilter', minWidth: 140 },
    {
      field: 'age',
      valueFormatter: (p: ValueFormatterParams) => `${p.value} yrs`,
      minWidth: 100,
    },
    { field: 'projectsCompleted', headerName: 'Projects', minWidth: 110 },
    {
      field: 'skills',
      cellRenderer: SkillsCellRenderer,
      minWidth: 220,
    },
    {
      field: 'hireDate',
      headerName: 'Start Date',
      valueFormatter: (p: ValueFormatterParams) =>
        p.value ? new Date(p.value as string).toLocaleDateString() : '',
      minWidth: 130,
    },
    { field: 'manager', minWidth: 180 },
  ], []);

  const defaultColDef = useMemo<ColDef>(() => ({
    sortable: true,
    resizable: true,
    filter: 'agTextColumnFilter',
    floatingFilter: true,
  }), []);

  /* ---------------- Handlers ---------------- */
  const getRowId = useCallback(
    (params: GetRowIdParams) => params.data.id.toString(),
    []
  );

  const onSelectionChanged = useCallback(() => {
    const nodes = gridRef.current?.api.getSelectedNodes() ?? [];
    setSelectedRows(nodes.map(n => n.data));
  }, []);

  const clearFilters = () => gridRef.current?.api.setFilterModel(null);
  const exportCsv = () => gridRef.current?.api.exportDataAsCsv();

  /* ---------------- Stats ---------------- */
  const stats = useMemo(() => {
    const total = rowData.length;
    const active = rowData.filter(e => e.isActive).length;
    const avgSalary = Math.round(rowData.reduce((s, e) => s + e.salary, 0) / total);
    const avgPerf = Math.round(
      rowData.reduce((s, e) => s + e.performanceRating * 20, 0) / total
    );
    return { total, active, avgSalary, avgPerf };
  }, [rowData]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Employee Dashboard</h1>
          <p className="text-gray-400 mt-1 uppercase text-xs font-medium">
            Manage and analyze workforce data
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            ['Total Employees', stats.total],
            ['Active Employees', stats.active],
            ['Average Salary', `$${stats.avgSalary.toLocaleString()}`],
            ['Average Performance', `${stats.avgPerf}%`],
          ].map(([label, value]) => (
            <div key={label} className="bg-white rounded-md shadow-sm p-6 flex flex-col justify-center">
              <p className="text-sm text-gray-500 mb-1 font-semibold">{label}</p>
              <p className="text-3xl font-bold text-green-800">{value}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-md shadow-sm">
          <div className="px-6 py-6 flex justify-between items-center">
            <h2 className="font-semibold text-gray-900">Employee Records</h2>
            <div className="flex gap-3">
            <button
              onClick={clearFilters}
              className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50 cursor-pointer"
            >
              Clear Filters
            </button>
            <button
              onClick={exportCsv}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 cursor-pointer"
            >
              Export CSV
            </button>
          </div>
          </div>
          <div className="ag-theme-material" style={{ height: 620 }}>
            <AgGridReact
              ref={gridRef}
              rowData={rowData}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              rowSelection={{ mode: 'multiRow', checkboxes: true }}
              pagination
              paginationPageSize={10}
              paginationPageSizeSelector={[10, 20, 50, 100]}
              onSelectionChanged={onSelectionChanged}
              getRowId={getRowId}
              theme={themeQuartz}
            />
          </div>
        </div>

        {/* Selection Info */}
        {selectedRows.length > 0 && (
          <div className="mt-6 bg-white rounded-md shadow-sm p-4 text-sm">
            {selectedRows.length} employee(s) selected
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
