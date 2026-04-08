'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FileText, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';

interface Report {
  id: string;
  title: string;
  type: string;
  period?: string;
  createdAt: string;
  content: string;
}

export default function ReportsPage() {
  const { status } = useSession();
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  if (status === 'unauthenticated') {
    redirect('/auth/signin');
  }

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await fetch('/api/reports/generate');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setReports(data);
      } catch (error) {
        toast.error('Failed to load reports');
      } finally {
        setIsLoading(false);
      }
    };

    if (status === 'authenticated') {
      fetchReports();
    }
  }, [status]);

  const handleGenerateReport = async () => {
    setIsGenerating(true);

    try {
      const response = await fetch('/api/reports/generate', {
        method: 'POST',
      });

      if (!response.ok) throw new Error('Failed to generate report');

      const { report } = await response.json();
      setReports((prev) => [report, ...prev]);
      toast.success('Report generated successfully!');
    } catch (error) {
      toast.error('Failed to generate report');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = (report: Report) => {
    const element = document.createElement('a');
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(report.content)
    );
    element.setAttribute('download', `${report.title}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success('Report downloaded!');
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
            <p className="text-gray-500 mt-2">
              Generate and manage impact reports
            </p>
          </div>
          <Button
            onClick={handleGenerateReport}
            isLoading={isGenerating}
          >
            <FileText size={20} className="mr-2" />
            Generate Report
          </Button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-gray-600">Loading reports...</p>
            </div>
          </div>
        ) : reports.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <FileText className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-500 mb-4">No reports yet</p>
              <p className="text-gray-500 text-sm mb-6">
                Generate your first impact report to see your organization's progress
              </p>
              <Button onClick={handleGenerateReport} isLoading={isGenerating}>
                Generate First Report
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {reports.map((report) => (
              <Card key={report.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="line-clamp-2">
                        {report.title}
                      </CardTitle>
                      <p className="text-sm text-gray-500 mt-2">
                        Generated: {formatDate(new Date(report.createdAt))}
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                      {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                    {report.content}
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleDownload(report)}
                      className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium text-sm"
                    >
                      <Download size={16} className="mr-2" />
                      Download
                    </button>
                    <button
                      onClick={() => {
                        window.alert(report.content);
                      }}
                      className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium text-sm"
                    >
                      View Full
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
