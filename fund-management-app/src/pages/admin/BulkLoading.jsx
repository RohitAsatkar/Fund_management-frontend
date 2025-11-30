import React from 'react';
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';

const BulkLoading = () => {
    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Bulk Loading</h1>
                <p className="text-gray-500">Upload multiple records at once</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Upload File</h3>
                        <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-500">
                                <Upload size={32} />
                            </div>
                            <h4 className="font-semibold text-gray-900">Drop your CSV file here</h4>
                            <p className="text-sm text-gray-500 mt-1">or click to browse</p>
                            <p className="text-xs text-gray-400 mt-4">Supports: CSV, Excel (max 10MB)</p>
                        </div>
                        <div className="mt-4 flex justify-between items-center">
                            <button className="text-primary text-sm font-medium hover:underline flex items-center gap-2">
                                <FileText size={16} />
                                Download Template
                            </button>
                            <button className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                                Upload
                            </button>
                        </div>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-xl flex gap-3">
                        <AlertCircle className="text-blue-600 shrink-0 mt-0.5" size={20} />
                        <div>
                            <h4 className="font-medium text-blue-900">Instructions</h4>
                            <ul className="list-disc list-inside text-sm text-blue-800 mt-1 space-y-1">
                                <li>Ensure your CSV follows the template format.</li>
                                <li>Dates should be in YYYY-MM-DD format.</li>
                                <li>Amounts should not contain currency symbols.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Uploads</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                                        <FileText size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900">investors_batch_0{i}.csv</h4>
                                        <p className="text-xs text-gray-500">Uploaded 2 hours ago</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="inline-flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                        <CheckCircle size={12} />
                                        Completed
                                    </span>
                                    <p className="text-xs text-gray-500 mt-1">124 records</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BulkLoading;
