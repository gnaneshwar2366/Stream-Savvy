import { Play, Star } from 'lucide-react';

export default function ContentCard({ content, onClick }) {
  return (
    <div
      onClick={onClick}
      className="group relative cursor-pointer transition-all duration-300 hover:scale-105"
    >
      <div className="aspect-[2/3] rounded-md overflow-hidden shadow-lg border border-gray-900">
        <img
          src={content.thumbnail_url}
          alt={content.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-emerald-500 p-4 rounded-full shadow-2xl shadow-emerald-500/50 transform scale-0 group-hover:scale-100 transition-transform duration-300">
              <Play className="h-8 w-8 text-black fill-current" />
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-white font-bold text-lg line-clamp-2">
              {content.title}
            </h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1 text-emerald-400">
                <Star className="h-4 w-4 fill-current" />
                <span className="text-sm font-semibold">{content.rating.toFixed(1)}</span>
              </div>
              <span className="text-gray-300 text-sm">{content.release_year}</span>
            </div>
            <span className="inline-block px-2 py-1 bg-gray-800 text-emerald-400 text-xs rounded-md font-medium">
              {content.genre}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
