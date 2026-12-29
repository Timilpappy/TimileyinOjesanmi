interface LegacyBeforePreviewProps {
  slug: string;
}

export function LegacyBeforePreview({ slug }: LegacyBeforePreviewProps) {
  switch (slug) {
    case 'bizflow':
      return <LegacyBizFlow />;
    case 'techtrail':
      return <LegacyTechTrail />;
    case 'washmate':
      return <LegacyWashMate />;
    case 'yusfook-digital':
      return <LegacyYusfook />;
    case 'personal-portfolio':
      return <LegacyPortfolio />;
    case 'pappyautos':
      return <LegacyPappyAutos />;
    default:
      return <LegacyBizFlow />;
  }
}

function LegacyChrome({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="w-full h-full flex flex-col rounded-t-xl bg-[#d6d3cd] border border-b-0 border-[#9c9890] overflow-hidden text-[#222222]">
      <div className="flex items-center gap-2 px-4 py-2 bg-[#c2beb6] border-b border-[#9c9890] shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#8f8b83]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#8f8b83]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#8f8b83]" />
        </div>
        <div className="px-2.5 py-0.5 rounded bg-[#efede9] border border-[#aba79f] text-[10px] font-mono-num text-[#5c5953] truncate max-w-[65%]">
          {url}
        </div>
      </div>
      <div className="flex-1 min-h-0 overflow-hidden bg-[#f2f0ec]">{children}</div>
    </div>
  );
}

function LegacyBizFlow() {
  const rows = [
    ['INV-1041', 'Acme Studio', 'Pending', '$4,200', '10/14'],
    ['INV-1042', 'Kola Logistics', 'Overdue', '$8,900', '10/02'],
    ['INV-1043', 'Nova Retail', 'Paid', '$2,150', '10/18'],
    ['INV-1044', 'Westline Co', 'Pending', '$6,400', '10/21'],
    ['INV-1045', 'Apex Works', 'Overdue', '$1,850', '09/29'],
    ['INV-1046', 'Civic Group', 'Paid', '$5,700', '10/24'],
  ];

  return (
    <LegacyChrome url="http://portal.bizflow-legacy.local/sheet.php">
      <div className="w-full h-full flex flex-col p-3 sm:p-4 gap-2.5 font-mono-num text-[10px] sm:text-[11px]">
        <div className="flex items-center justify-between bg-[#e0ddd6] border border-[#aba79f] px-3 py-1.5">
          <span className="font-semibold text-[#1f1f1f]">BizFlow v1.2 — Operations Sheet</span>
          <span className="text-[#5c5953]">Export CSV | Print | Settings | Help</span>
        </div>

        <div className="flex flex-wrap gap-1.5 text-[9px] text-[#444]">
          <span className="px-2 py-0.5 bg-[#e6e3dd] border border-[#a8a49c]">All Records</span>
          <span className="px-2 py-0.5 bg-[#e6e3dd] border border-[#a8a49c]">Unpaid Only</span>
          <span className="px-2 py-0.5 bg-[#e6e3dd] border border-[#a8a49c]">Filter Date</span>
          <span className="px-2 py-0.5 bg-[#e6e3dd] border border-[#a8a49c]">Assign Rep</span>
          <span className="px-2 py-0.5 bg-[#e6e3dd] border border-[#a8a49c]">+ Add Row</span>
        </div>

        <div className="flex-1 min-h-0 overflow-hidden border border-[#9e9a92] bg-white">
          <div className="grid grid-cols-5 bg-[#d9d6cf] border-b border-[#9e9a92] font-semibold text-[#2a2a2a] px-2 py-1 text-[9px] sm:text-[10px]">
            <span>ID</span>
            <span>Client</span>
            <span>Status</span>
            <span>Amount</span>
            <span>Due</span>
          </div>
          {rows.map((r, i) => (
            <div
              key={r[0]}
              className={`grid grid-cols-5 px-2 py-1.5 border-b border-[#dfdcd6] text-[9px] sm:text-[10px] ${
                i % 2 === 1 ? 'bg-[#f4f2ee]' : 'bg-white'
              }`}
            >
              <span>{r[0]}</span>
              <span className="truncate">{r[1]}</span>
              <span
                className={
                  r[2] === 'Overdue'
                    ? 'text-[#9e2a2b] font-semibold'
                    : r[2] === 'Paid'
                    ? 'text-[#2b6b4f]'
                    : 'text-[#666]'
                }
              >
                {r[2]}
              </span>
              <span>{r[3]}</span>
              <span>{r[4]}</span>
            </div>
          ))}
        </div>
        <div className="text-[9px] text-[#6b6760] flex justify-between">
          <span>No summary KPIs or trend visualization available</span>
          <span>Page 1 of 14</span>
        </div>
      </div>
    </LegacyChrome>
  );
}

function LegacyTechTrail() {
  const posts = [
    ['[HELP] Design tokens naming convention?', 'Posted by user_402 · 2d ago · 24 comments'],
    ['Anyone using React grids for dark UI?', 'Posted by dev_tim · 3d ago · 18 comments'],
    ['Portfolio review request - UX case studies', 'Posted by maya_k · 4d ago · 31 comments'],
    ['CSS clamp() vs media queries thread', 'Posted by css_nerd · 5d ago · 15 comments'],
    ['Beginner roadmap for UI systems 2025', 'Posted by newbie99 · 6d ago · 42 comments'],
    ['Share your VS Code font setup', 'Posted by codeday · 1w ago · 19 comments'],
  ];

  return (
    <LegacyChrome url="http://forum.techtrail.org/index.html?board=all">
      <div className="w-full h-full flex flex-col p-3 sm:p-5 gap-2 text-[#222]">
        <div className="bg-[#dad7d0] border border-[#a8a49c] px-3 py-1.5 flex items-center justify-between text-[10px]">
          <span className="font-bold">TECHTRAIL CLASSIC FORUM</span>
          <span className="underline text-[#335588]">Login / Register / Rules / FAQ</span>
        </div>

        <div className="bg-[#eae8e3] border border-[#bbb7af] p-2 text-[9px] text-[#555]">
          Boards: General | Frontend | Backend | Design | Jobs | Off-Topic | Archive
        </div>

        <div className="flex-1 min-h-0 flex flex-col divide-y divide-[#c9c5bd] border border-[#a8a49c] bg-white overflow-hidden">
          {posts.map(([title, meta]) => (
            <div key={title} className="px-3 py-2 flex flex-col gap-0.5">
              <span className="text-[10px] sm:text-[11px] font-medium text-[#224488] underline truncate">
                {title}
              </span>
              <span className="text-[8.5px] sm:text-[9px] text-[#666] font-mono-num">
                {meta}
              </span>
            </div>
          ))}
        </div>
      </div>
    </LegacyChrome>
  );
}

function LegacyWashMate() {
  return (
    <LegacyChrome url="http://washmate-booking.example/order-form">
      <div className="w-full h-full flex items-center justify-center p-3 sm:p-5 bg-[#e6e4df]">
        <div className="w-full max-w-[340px] bg-white border border-[#9e9a92] p-3.5 sm:p-4 flex flex-col gap-2 text-[#222] text-[10px]">
          <div className="font-bold text-xs border-b border-[#ccc] pb-1.5">
            WashMate Manual Pickup Request Form
          </div>

          <div className="grid grid-cols-[90px_1fr] gap-2 items-center">
            <span className="text-[#555]">Full Name:</span>
            <div className="h-5 border border-[#aaa] bg-[#f7f7f7] px-1.5 flex items-center text-[9px] text-[#777]">
              Enter name
            </div>
          </div>

          <div className="grid grid-cols-[90px_1fr] gap-2 items-center">
            <span className="text-[#555]">Phone #:</span>
            <div className="h-5 border border-[#aaa] bg-[#f7f7f7] px-1.5 flex items-center text-[9px] text-[#777]">
              +234 ...
            </div>
          </div>

          <div className="grid grid-cols-[90px_1fr] gap-2 items-center">
            <span className="text-[#555]">Service Type:</span>
            <div className="h-5 border border-[#aaa] bg-[#f7f7f7] px-1.5 flex items-center text-[9px] text-[#444]">
              Select dropdown ▾
            </div>
          </div>

          <div className="grid grid-cols-[90px_1fr] gap-2 items-center">
            <span className="text-[#555]">Pickup Day:</span>
            <div className="h-5 border border-[#aaa] bg-[#f7f7f7] px-1.5 flex items-center text-[9px] text-[#777]">
              DD / MM / YYYY
            </div>
          </div>

          <div className="grid grid-cols-[90px_1fr] gap-2 items-start">
            <span className="text-[#555]">Garment Notes:</span>
            <div className="h-10 border border-[#aaa] bg-[#f7f7f7] p-1 text-[9px] text-[#777]">
              List items manually...
            </div>
          </div>

          <div className="pt-1 flex justify-end gap-2">
            <span className="px-2.5 py-1 bg-[#e0e0e0] border border-[#999] text-[9px]">
              Clear
            </span>
            <span className="px-2.5 py-1 bg-[#444] text-white text-[9px]">
              Submit Request
            </span>
          </div>
          <span className="text-[8.5px] text-[#777] text-center pt-0.5">
            * Prices confirmed via phone call after submission
          </span>
        </div>
      </div>
    </LegacyChrome>
  );
}

function LegacyPappyAutos() {
  const listings = [
    ['2021 Sedan LX', '$19,500', '48k mi'],
    ['2020 SUV Base', '$24,200', '61k mi'],
    ['2022 Coupe GT', '$34,900', '22k mi'],
    ['2019 Hatchback', '$14,800', '73k mi'],
    ['2023 Sedan S', '$28,100', '12k mi'],
    ['2018 Touring', '$16,400', '89k mi'],
  ];

  return (
    <LegacyChrome url="http://classifieds.pappyautos.local/listings">
      <div className="w-full h-full flex flex-col p-3 sm:p-4 gap-2 text-[#222]">
        <div className="bg-[#d6d3cd] border border-[#a39f97] px-2.5 py-1.5 flex items-center justify-between text-[9px]">
          <span className="font-bold">PAPPY AUTOS CLASSIFIEDS</span>
          <span>Make ▾ | Model ▾ | Min $ | Max $ | Zip | Go</span>
        </div>

        <div className="flex-1 min-h-0 grid grid-cols-3 gap-2">
          {listings.map(([name, price, mi]) => (
            <div
              key={name}
              className="border border-[#a8a49c] bg-white p-1.5 flex flex-col justify-between text-[8.5px]"
            >
              <div className="h-10 sm:h-12 bg-[#d5d2cc] border border-[#bdb9b1] flex items-center justify-center text-[#666] text-[8px]">
                Photo
              </div>
              <div className="mt-1">
                <div className="font-bold truncate">{name}</div>
                <div className="text-[#8a2d2d] font-semibold font-mono-num">
                  {price}
                </div>
                <div className="text-[#666] font-mono-num">{mi}</div>
              </div>
              <div className="mt-1 text-[8px] underline text-[#335588]">
                Call dealer
              </div>
            </div>
          ))}
        </div>
      </div>
    </LegacyChrome>
  );
}

function LegacyYusfook() {
  return (
    <LegacyChrome url="http://yusfook-media.example/brand-assets-old">
      <div className="w-full h-full flex flex-col p-3 sm:p-5 gap-2.5 text-[#222]">
        <div className="bg-[#d6d3cd] border border-[#9e9a92] px-3 py-1.5 flex items-center justify-between text-[10px]">
          <span className="font-bold">YUSFOOK DIGITAL — OLD BRAND DECK</span>
          <span className="text-[#666]">mixed_fonts_final_v2.ppt</span>
        </div>

        <div className="flex-1 min-h-0 grid grid-cols-2 gap-2.5">
          <div className="bg-white border-2 border-dashed border-[#9e9a92] p-3 flex flex-col justify-between">
            <span className="text-[8.5px] uppercase text-[#666]">Old Wordmark</span>
            <div className="font-serif italic font-bold text-lg sm:text-2xl text-[#1e3a5f]">
              Yusfook Digital
            </div>
            <span className="text-[8px] text-[#777]">No grid rules or spacing guide</span>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex-1 bg-[#f0ede6] border border-[#a8a49c] p-2.5 flex flex-col justify-between text-[8.5px]">
              <span className="font-semibold">Inconsistent Colors</span>
              <div className="grid grid-cols-4 gap-1 h-6">
                <div className="bg-[#c0392b]" />
                <div className="bg-[#2980b9]" />
                <div className="bg-[#f39c12]" />
                <div className="bg-[#7f8c8d]" />
              </div>
            </div>
            <div className="flex-1 bg-white border border-[#a8a49c] p-2.5 text-[8.5px] flex flex-col justify-center gap-0.5">
              <span className="font-bold">Social Flyer Template</span>
              <span className="text-[#666]">Unaligned text, heavy borders, low contrast</span>
            </div>
          </div>
        </div>
      </div>
    </LegacyChrome>
  );
}

function LegacyPortfolio() {
  return (
    <LegacyChrome url="http://mysite.example/resume.html">
      <div className="w-full h-full flex flex-col p-4 sm:p-6 gap-2.5 bg-white text-[#111] font-serif">
        <div className="border-b border-[#999] pb-1.5">
          <div className="text-sm sm:text-base font-bold">Ojesanmi Timileyin</div>
          <div className="text-[9px] text-[#444]">
            Designer / Developer — Links:{' '}
            <span className="underline text-[#1144aa]">Home</span> |{' '}
            <span className="underline text-[#1144aa]">Work</span> |{' '}
            <span className="underline text-[#1144aa]">Email</span>
          </div>
        </div>

        <p className="text-[9px] sm:text-[10px] leading-snug text-[#333] max-w-md">
          Welcome to my personal webpage. Below is a plain text list of my past design and web projects with no previews or filtering options.
        </p>

        <ul className="list-disc pl-4 flex flex-col gap-1 text-[9px] sm:text-[10px] text-[#1144aa] underline">
          <li>BizFlow Dashboard (PDF link)</li>
          <li>TechTrail Community Site</li>
          <li>WashMate Laundry App Screens</li>
          <li>Yusfook Digital Branding Files</li>
          <li>PappyAutos Car Listing Concept</li>
        </ul>
      </div>
    </LegacyChrome>
  );
}
