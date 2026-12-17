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
    <div className="min-h-screen bg-gradient-to-br from-[#eef4f2] via-[#f7faf9] to-[#e9f1ee] p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Executive Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-emerald-900/10 text-[11px] font-semibold uppercase tracking-widest text-emerald-800 mb-2 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Global Top 500 Intelligence
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-[#173f33]">
              Lead Engine 2.0
            </h1>
            <p className="text-sm text-[#556b64] mt-0.5">
              Real-time M&amp;A, IPOs, Corporate Actions &amp; Executive HR — Curated by MLN.
            </p>
          </div>
          <div className="text-xs font-medium text-[#5d736c] bg-white/70 backdrop-blur px-3.5 py-2 rounded-2xl border border-emerald-900/5 shadow-xs">
            Sports, entertainment &amp; non-corporate noise filtered out
          </div>
        </div>

        {/* Two-Column Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* LEFT FEED: M&A and IPOs */}
          <div className="h-[78vh]">
            <NewsSidebar
              type="deals_ipo"
              title="Corporate Intelligence"
              subtitle="Global M&A, IPOs, Acquisitions & Deals · Curated by MLN."
            />
          </div>

          {/* RIGHT FEED: Corporate & HR */}
          <div className="h-[78vh]">
            <NewsSidebar
              type="corporate_hr"
              title="Corporate HR & Leadership"
              subtitle="Corporate News, C-Suite Moves, Layoffs & Hiring · Curated by MLN."
            />
          </div>
        </div>
      </div>
    </div>
  );
}