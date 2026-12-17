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
        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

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

  if (loading) {
    return (
      <div className="bg-[#f4f8f7] rounded-[32px] p-6 h-full text-[#3d6b5e] text-sm">
        Loading {title}...
      </div>
    );
  }

  return (
    <div className="bg-[#f4f8f7] rounded-[32px] p-6 h-full flex flex-col shadow-sm">
      {/* Header */}
      <div className="mb-4 px-1">
        <h2 className="text-[22px] font-medium text-[#2f6653] leading-tight">
          {title}
        </h2>
        <p className="text-sm text-[#6b7b76] mt-0.5">{subtitle}</p>
      </div>

      {/* Inner White Card */}
      <div className="bg-white rounded-[28px] shadow-sm overflow-y-auto flex-1 px-6 py-2">
        {news.length === 0 ? (
          <p className="text-sm text-gray-400 py-6 text-center">
            No Top 500 corporate updates found right now.
          </p>
        ) : (
          news.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block py-4 border-b border-gray-100 last:border-b-0 group"
            >
              <h3 className="text-[17px] font-normal text-[#386b59] leading-snug group-hover:underline">
                {item.title}
              </h3>
              <p className="text-[13px] text-[#5e6e69] mt-1.5 leading-relaxed line-clamp-2">
                {item.description || item.source?.name}
              </p>
            </a>
          ))
        )}
      </div>
    </div>
  );
};

export default NewsSidebar;