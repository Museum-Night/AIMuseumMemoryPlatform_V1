import React, { useState } from 'react';
import { Upload, Image as ImageIcon, Sparkles, CheckCircle2 } from 'lucide-react';

interface ImportScreenProps {
  onStartAI: () => void;
}

export function ImportScreen({ onStartAI }: ImportScreenProps) {
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'recognizing' | 'done'>('idle');

  const photos = [
    { id: 1, name: 'IMG_20260710_1031.jpg', time: '10:31 AM', selected: true },
    { id: 2, name: 'IMG_20260710_1035.jpg', time: '10:35 AM', selected: true },
    { id: 3, name: 'IMG_20260710_1042.jpg', time: '10:42 AM', selected: true },
    { id: 4, name: 'IMG_20260710_1105.jpg', time: '11:05 AM', selected: false },
  ];

  const handleSimulateAI = () => {
    setUploadState('uploading');
    setTimeout(() => setUploadState('recognizing'), 1000);
    setTimeout(() => setUploadState('done'), 2500);
    setTimeout(() => onStartAI(), 3000);
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 max-w-4xl mx-auto w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-light text-gray-900 mb-2">Create Museum Visit</h2>
        <p className="text-gray-500">Import your photos to begin organizing your museum memory.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-gray-50 border border-gray-200 p-5 rounded-lg">
            <h3 className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-wider">Visit Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Museum Name</label>
                <input type="text" defaultValue="Metropolitan Museum of Art" className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Exhibition Name</label>
                <input type="text" defaultValue="Asian Art Collection" className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Date</label>
                  <input type="text" defaultValue="2026-07-10" className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Location</label>
                  <input type="text" defaultValue="New York, NY" className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="border-2 border-dashed border-gray-300 bg-gray-50 rounded-lg p-10 flex flex-col items-center justify-center text-center hover:bg-gray-100 transition-colors cursor-pointer">
            <Upload className="w-8 h-8 text-gray-400 mb-3" />
            <p className="text-sm font-medium text-gray-900">Drag and drop photos here</p>
            <p className="text-xs text-gray-500 mt-1">or click to browse from your computer</p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-900">Imported Photos</h3>
              <span className="text-xs text-gray-500">{photos.length} files</span>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <ul className="divide-y divide-gray-100">
                {photos.map(photo => (
                  <li key={photo.id} className="flex items-center p-3 hover:bg-gray-50">
                    <input type="checkbox" defaultChecked={photo.selected} className="mr-4 rounded border-gray-300 text-teal-600 focus:ring-teal-600" />
                    <div className="w-10 h-10 bg-gray-200 flex items-center justify-center rounded mr-4">
                      <ImageIcon className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{photo.name}</p>
                      <p className="text-xs text-gray-500">{photo.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button 
              onClick={handleSimulateAI}
              disabled={uploadState !== 'idle'}
              className="flex items-center px-6 py-2.5 bg-teal-600 text-white text-sm font-medium rounded-md hover:bg-teal-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {uploadState === 'idle' && (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Start AI Recognition
                </>
              )}
              {uploadState === 'uploading' && 'Uploading...'}
              {uploadState === 'recognizing' && 'Recognizing exhibits & extracting labels...'}
              {uploadState === 'done' && (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Organization Complete
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
