import { X, Maximize, Volume2 } from 'lucide-react';

export default function PlayerPage({ videoUrl, onClose }) {
  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 bg-slate-800/80 hover:bg-slate-700 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
      >
        <X className="h-6 w-6" />
      </button>

      <div className="w-full h-full flex items-center justify-center">
        <div className="relative w-full max-w-7xl aspect-video bg-slate-900">
          <video
            src={videoUrl}
            controls
            autoPlay
            className="w-full h-full"
            controlsList="nodownload"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-8 opacity-0 hover:opacity-100 transition-opacity duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-white">
          <div className="flex items-center space-x-4">
            <button className="hover:text-red-500 transition-colors">
              <Volume2 className="h-6 w-6" />
            </button>
          </div>
          <button className="hover:text-red-500 transition-colors">
            <Maximize className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
