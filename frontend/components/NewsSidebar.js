// "use client";

// import React, { useState, useEffect } from 'react';

// const NewsSidebar = ({ type, title, subtitle }) => {
//   const [news, setNews] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchNews = async () => {
//       setLoading(true);
//       try {
//         // Construct the URL using your environment variable and the API prefixt:8000';
//         const baseUrl = process.env.NEXT_PUBLIC_API_URL; // This should be https://news-jobs-research.onrender.com
//         const endpoint = type === 'corporate' ? '/api/v1/corporate' : '/api/v1/news';
        
//         const fullUrl = `${baseUrl}${endpoint}`; 
//         const response = await fetch(fullUrl);
        
//         if (!response.ok) {
//           throw new Error(`Error: ${response.status}`);
//         }
        
//         const data = await response.json();
//         setNews(data.results || []);
//       } catch (error) {
//         console.error("Failed to fetch news:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchNews();
//   }, [type]);

//   if (loading) return <div className="p-4 text-gray-500">Loading {title}...</div>;

//   return (
//     <div className="bg-white rounded-lg shadow h-full overflow-hidden flex flex-col">
//       <div className="p-4 border-b">
//         <h2 className="font-bold text-lg">{title}</h2>
//         <p className="text-xs text-gray-400">{subtitle}</p>
//       </div>
//       <div className="overflow-y-auto flex-1 p-4 space-y-4">
//         {news.map((item, index) => (
//           <div key={index} className="border-b pb-2">
//             <a 
//               href={item.url} 
//               target="_blank" 
//               rel="noopener noreferrer" 
//               className="text-sm font-medium hover:text-blue-600 block"
//             >
//               {item.title}
//             </a>
//             <p className="text-xs text-gray-500 mt-1">{item.source?.name}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default NewsSidebar;

"use client";

import React, { useState, useEffect } from 'react';

const formatTimeAgo = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';
  const diffMins = Math.floor((Date.now() - date.getTime()) / 60000);
  if (diffMins < 60) return `${Math.max(1, diffMins)}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
};

const NewsSidebar = ({ type, title, subtitle = "Curated by MLN." }) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
        const isDealsFeed = type === 'deals_ipo' || type === 'corporate';
        const endpoint = isDealsFeed ? '/api/v1/corporate' : '/api/v1/news';

        const response = await fetch(`${baseUrl}${endpoint}`);
        if (!response.ok) throw new Error(`Error: ${response.status}`);

        const data = await response.json();
        setNews(data.results || []);
      } catch (error) {
        console.error("Failed to fetch news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [type]);

  const isDeals = type === 'deals_ipo' || type === 'corporate';
  const badgeStyle = isDeals
    ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
    : 'bg-teal-50 text-teal-700 border-teal-200/80';

  if (loading) {
    return (
      <div className="bg-[#f3f8f6] rounded-[32px] p-6 h-full flex flex-col border border-emerald-900/5 shadow-sm">
        <div className="mb-4 px-1">
          <div className="h-6 w-48 bg-emerald-900/10 rounded-full animate-pulse mb-2" />
          <div className="h-4 w-32 bg-emerald-900/5 rounded-full animate-pulse" />
        </div>
        <div className="bg-white rounded-[26px] p-6 space-y-5 flex-1 shadow-sm">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="space-y-2 pb-4 border-b border-gray-100 last:border-0">
              <div className="h-4 w-24 bg-gray-100 rounded-full animate-pulse" />
              <div className="h-5 w-full bg-gray-200/80 rounded animate-pulse" />
              <div className="h-4 w-5/6 bg-gray-100 rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f3f8f6] rounded-[32px] p-6 h-full flex flex-col border border-emerald-900/5 shadow-sm">
      {/* Card Header */}
      <div className="flex items-start justify-between mb-4 px-1">
        <div>
          <h2 className="text-[22px] font-semibold tracking-tight text-[#1f5141] leading-tight">
            {title}
          </h2>
          <p className="text-xs font-medium text-[#5d736c] mt-1">{subtitle}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white text-[11px] font-semibold text-emerald-700 border border-emerald-100 shadow-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {news.length} Live
        </span>
      </div>

      {/* Inner White Feed Container */}
      <div className="bg-white rounded-[26px] shadow-[0_2px_12px_rgba(16,60,45,0.04)] overflow-y-auto flex-1 px-5 py-2 divide-y divide-gray-100">
        {news.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-12 text-center">
            <p className="text-sm font-medium text-gray-500">No Top 500 updates right now</p>
            <p className="text-xs text-gray-400 mt-1">Feeds refresh automatically every 30 minutes.</p>
          </div>
        ) : (
          news.map((item, index) => {
            const timeAgo = formatTimeAgo(item.publishedAt);
            return (
              <a
                key={index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-4 px-2 -mx-2 rounded-2xl transition-all duration-200 hover:bg-[#f7fbf9] group"
              >
                {/* Top Meta Row: Company / Tag + Timestamp */}
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    {item.company && (
                      <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${badgeStyle}`}>
                        {item.company}
                      </span>
                    )}
                    <span className="text-[11px] font-medium text-gray-400">
                      {item.source?.name}
                    </span>
                  </div>
                  {timeAgo && (
                    <span className="text-[11px] text-gray-400 whitespace-nowrap">
                      {timeAgo}
                    </span>
                  )}
                </div>

                {/* Headline */}
                <h3 className="text-[15.5px] font-semibold text-[#235847] leading-snug group-hover:text-emerald-700 transition-colors flex items-start justify-between gap-2">
                  <span>{item.title}</span>
                  <span className="text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity text-sm shrink-0 mt-0.5">
                    ↗
                  </span>
                </h3>

                {/* 1-Line Summary Below Headline */}
                <p className="text-[13px] text-[#5c6f69] mt-1.5 leading-relaxed line-clamp-2">
                  {item.description || `Latest corporate briefing reported by ${item.source?.name}.`}
                </p>
              </a>
            );
          })
        )}
      </div>
    </div>
  );
};

export default NewsSidebar;