import Link from "next/link";

interface CaseStudyCardProps {
  category: string;
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  link: string;
  bgClass: string;
}

export default function CaseStudyCard({
  category,
  title,
  description,
  metricLabel,
  metricValue,
  link,
  bgClass,
}: CaseStudyCardProps) {
  return (
    <div className="bg-surface-container-lowest rounded-card overflow-hidden border border-outline-variant/20 group hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 flex flex-col h-full cursor-pointer">
      <div className={`h-60 p-6 flex flex-col justify-between text-white relative overflow-hidden ${bgClass}`}>
        {/* Subtle background animation effect */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
        
        {/* Abstract shapes for premium feel */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-all duration-500" />
        <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-white/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700 ease-out" />
        
        <span className="text-xs font-mono px-3 py-1.5 bg-white/20 backdrop-blur-md rounded-full w-max relative z-10 border border-white/20 uppercase tracking-wider font-semibold shadow-sm">
          {category}
        </span>
        
        <div className="relative z-10 transform group-hover:-translate-y-1 transition-transform duration-500">
          <h3 className="text-2xl font-extrabold tracking-tight mb-2 group-hover:text-white/90 transition-colors">{title}</h3>
          <p className="text-sm text-white/80 line-clamp-2 leading-relaxed font-medium">
            {description}
          </p>
        </div>
      </div>
      
      <div className="p-6 space-y-6 flex-1 flex flex-col justify-between relative bg-surface-container-lowest">
        <div className="flex justify-between items-center text-sm border-b border-outline-variant/10 pb-4">
          <span className="text-on-surface-variant font-medium tracking-wide">{metricLabel}</span>
          <span className="font-extrabold text-secondary">{metricValue}</span>
        </div>
        
        <Link 
          href={link} 
          className="relative flex items-center justify-center gap-2 w-full py-3.5 bg-primary text-on-primary rounded-full text-sm font-bold overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98] group/btn"
        >
          <span className="relative z-10 flex items-center gap-2 transition-transform duration-300 group-hover/btn:-translate-x-1">
            Explore Case Study
            <span className="material-symbols-outlined text-sm opacity-0 -translate-x-4 transition-all duration-300 group-hover/btn:opacity-100 group-hover/btn:translate-x-0">
              arrow_forward
            </span>
          </span>
          {/* Shine effect */}
          <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 opacity-40 group-hover/btn:animate-[none] group-hover/btn:left-full transition-all duration-700 ease-in-out" />
        </Link>
      </div>
    </div>
  );
}
