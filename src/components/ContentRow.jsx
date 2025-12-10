import { ChevronLeft, ChevronRight } from 'lucide-react';
import ContentCard from './ContentCard';
import { useRef, useState } from 'react';

export default function ContentRow({ title, items, onItemClick }) {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -800 : 800;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  if (items.length === 0) return null;

  return (
    <div className="relative group">
      <h2 className="text-2xl font-bold text-white mb-4 px-4 sm:px-6 lg:px-8">
        {title}
      </h2>

      <div className="relative px-4 sm:px-6 lg:px-8">
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/80 hover:bg-emerald-500 hover:text-black text-white p-3 rounded-full shadow-xl border border-gray-800 opacity-0 group-hover:opacity-100 transition-all duration-300 ml-2"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}

        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/80 hover:bg-emerald-500 hover:text-black text-white p-3 rounded-full shadow-xl border border-gray-800 opacity-0 group-hover:opacity-100 transition-all duration-300 mr-2"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item) => (
            <div key={item.id} className="flex-none w-48">
              <ContentCard content={item} onClick={() => onItemClick(item)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
