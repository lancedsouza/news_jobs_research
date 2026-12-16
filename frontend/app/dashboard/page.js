// "use client";

// import React from 'react';
// import NewsSidebar from '../../components/NewsSidebar';

// export default function DashboardPage() {
//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* Dashboard Header */}
//       <div className="mb-6">
//         <h1 className="text-2xl font-bold text-gray-900">Lead Engine 2.0</h1>
//         <p className="text-sm text-gray-500">Market & Corporate Intelligence Workspace</p>
//       </div>

//       {/* Two-Column Responsive Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
//         {/* LEFT FEED: Corporate Intelligence */}
//         <div className="h-[80vh]">
//           <NewsSidebar 
//             type="corporate" 
//             title="Corporate Intelligence" 
//             subtitle="Funding, Mergers, and Leadership Changes" 
//           />
//         </div>

//         {/* RIGHT FEED: Market Insights */}
//         <div className="h-[80vh]">
//           <NewsSidebar 
//             type="market" 
//             title="Market Insights" 
//             subtitle="General Macro & Startup Ecosystem Updates" 
//           />
//         </div>

//       </div>
//     </div>
//   );
// }

"use client";

import React from 'react';
import NewsSidebar from '../../components/NewsSidebar';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Dashboard Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Lead Engine 2.0</h1>
        <p className="text-sm text-gray-500">Global Corporate Intelligence: M&A, IPOs & Executive HR</p>
      </div>

      {/* Two-Column Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* LEFT FEED: M&A and IPOs */}
        <div className="h-[80vh]">
          <NewsSidebar 
            type="deals_ipo" 
            title="M&A & IPO Activity" 
            subtitle="Global Mergers, Acquisitions, Listings & Spin-offs" 
          />
        </div>

        {/* RIGHT FEED: Corporate HR & Leadership */}
        <div className="h-[80vh]">
          <NewsSidebar 
            type="corporate_hr" 
            title="Corporate HR & Leadership" 
            subtitle="C-Suite Moves, Layoffs, Restructuring & Hiring Drives" 
          />
        </div>

      </div>
    </div>
  );
}