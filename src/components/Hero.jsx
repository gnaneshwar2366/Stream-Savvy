import { Play, Info } from 'lucide-react';

export default function Hero({ content, onPlay, onInfo }) {
  if (!content) return null;

  return (
    <div className="relative h-[600px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${content.thumbnail_url})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-2xl">
            {content.title}
          </h1>

          <div className="flex items-center space-x-4 text-sm">
            <span className="px-3 py-1 bg-emerald-500 text-black rounded-md font-bold">
              {content.rating.toFixed(1)} ★
            </span>
            <span className="text-gray-300 font-medium">{content.release_year}</span>
            <span className="text-gray-300 font-medium">{content.genre}</span>
          </div>

          <p className="text-lg text-gray-200 leading-relaxed line-clamp-3 drop-shadow-lg">
            {content.description}
          </p>

          <div className="flex space-x-4">
            <button
              onClick={onPlay}
              className="flex items-center space-x-2 bg-emerald-500 text-black px-8 py-3 rounded-md font-bold hover:bg-emerald-400 transition-all duration-300 shadow-xl hover:shadow-emerald-500/50 hover:scale-105"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>Play Now</span>
            </button>

            <button
              onClick={onInfo}
              className="flex items-center space-x-2 bg-gray-800/80 text-white px-8 py-3 rounded-md font-bold hover:bg-gray-700 transition-all duration-300 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:scale-105 border border-gray-700"
            >
              <Info className="h-5 w-5" />
              <span>More Info</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
