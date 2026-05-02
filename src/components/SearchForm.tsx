import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Sparkles, Search, MoveRight } from 'lucide-react';
import { motion } from 'framer-motion';

const searchSchema = z.object({
  query: z.string().min(2, 'The stylist needs more detail...'),
});

type SearchFormData = z.infer<typeof searchSchema>;

interface SearchFormProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
  });

  const categories = ['Wedding', 'Casual', 'Party', 'Office', 'Date Night'];

  const onSubmit = (data: SearchFormData) => {
    onSearch(data.query);
  };

  return (
    <div className="w-full space-y-12">
      <form onSubmit={handleSubmit(onSubmit)} className="relative">
        <div className="relative flex items-center border-b-2 border-onyx/10 dark:border-white/10 focus-within:border-accent transition-colors py-4">
          <Search className="absolute left-0 text-gray-400" size={24} strokeWidth={1} />
          <input
            {...register('query')}
            type="text"
            autoComplete="off"
            placeholder="E.g., 'Modern Minimalist', 'Summer Gala'..."
            className="w-full pl-12 pr-40 bg-transparent outline-none text-2xl md:text-3xl font-serif italic placeholder:text-gray-200 dark:placeholder:text-gray-800"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="absolute right-0 flex items-center gap-4 text-xs font-bold uppercase tracking-widest hover:text-accent disabled:opacity-50 transition-colors group"
          >
            <span>{isLoading ? 'Curating' : 'Curate Edit'}</span>
            <div className="w-10 h-10 border border-onyx/10 dark:border-white/10 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-all">
                <MoveRight size={18} />
            </div>
          </button>
        </div>
        {errors.query && (
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-8 left-0 text-[10px] text-accent font-bold uppercase tracking-widest"
          >
            {errors.query.message}
          </motion.p>
        )}
      </form>

      <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setValue('query', cat);
              onSearch(cat);
            }}
            className="group flex flex-col items-center gap-2"
          >
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400 group-hover:text-accent transition-colors">
                {cat}
            </span>
            <motion.div 
                whileHover={{ width: '100%' }}
                className="h-px bg-accent w-0 transition-all duration-500" 
            />
          </button>
        ))}
      </div>
    </div>
  );
};
