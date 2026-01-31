import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, X, Loader2 } from 'lucide-react';
import { GeocodingResult } from '@/types/weather';

interface SearchBarProps {
  onSearch: (query: string) => Promise<GeocodingResult[]>;
  onSelectLocation: (location: GeocodingResult) => void;
  onGetCurrentLocation: () => void;
  loading?: boolean;
}

export const SearchBar = ({
  onSearch,
  onSelectLocation,
  onGetCurrentLocation,
  loading,
}: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout>();

  const handleSearch = useCallback(async (value: string) => {
    setQuery(value);
    
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (!value.trim()) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      const searchResults = await onSearch(value);
      setResults(searchResults);
      setIsOpen(searchResults.length > 0);
      setSearching(false);
    }, 300);
  }, [onSearch]);

  const handleSelect = (location: GeocodingResult) => {
    onSelectLocation(location);
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-md mx-auto">
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3">
          {searching ? (
            <Loader2 className="w-5 h-5 text-white/60 animate-spin" />
          ) : (
            <Search className="w-5 h-5 text-white/60" />
          )}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search city..."
            className="flex-1 bg-transparent text-white placeholder-white/40 outline-none text-base font-medium"
          />
          {query && (
            <button
              onClick={handleClear}
              className="p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-white/60" />
            </button>
          )}
          <div className="w-px h-6 bg-white/20" />
          <button
            onClick={onGetCurrentLocation}
            disabled={loading}
            className="p-2 hover:bg-white/10 rounded-full transition-colors disabled:opacity-50"
            title="Use current location"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 text-white/80 animate-spin" />
            ) : (
              <MapPin className="w-5 h-5 text-white/80" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 glass-card rounded-xl overflow-hidden z-50"
          >
            {results.map((location, index) => (
              <motion.button
                key={location.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleSelect(location)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors text-left"
              >
                <MapPin className="w-4 h-4 text-white/60 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium truncate">{location.name}</p>
                  <p className="text-white/50 text-sm truncate">
                    {[location.admin1, location.country].filter(Boolean).join(', ')}
                  </p>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
