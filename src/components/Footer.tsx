import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Facebook SVG Icon Component (inline, so no package dependency)
const FacebookIcon = ({ className = '', size = 24 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="12" fill="#1877F2"/>
    <path
      d="M15.1301 12.0625L15.4211 10.0938H13.5301V8.85156C13.5301 8.32227 13.7923 7.80762 14.6592 7.80762H15.5V6.14844C15.5 6.14844 14.702 6 13.9409 6C12.3501 6 11.3751 6.94434 11.3751 8.64844V10.0938H9.75V12.0625H11.3751V17H13.5301V12.0625H15.1301Z"
      fill="#fff"
    />
  </svg>
);

const Footer: React.FC = () => {
  // CSS to prevent text selection
  const noSelectStyle: React.CSSProperties = {
    userSelect: 'none',
    WebkitUserSelect: 'none',
    MozUserSelect: 'none',
    msUserSelect: 'none'
  };

  // State for popup
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <footer className="bg-gray-800 text-white py-6 mt-10" style={noSelectStyle}>
        <div className="max-w-4xl mx-auto px-4 text-center" style={noSelectStyle}>
          <p className="mb-2" style={noSelectStyle}>
            © 2025 TaxEasy - เครื่องคำนวณภาษีแม่ค้าออนไลน์
          </p>
          <div className="text-sm text-gray-400 space-x-4" style={noSelectStyle}>
            <Link to="/privacy" className="hover:text-white" style={noSelectStyle}>
              นโยบายความเป็นส่วนตัว
            </Link>
            <span>|</span>
            {/* ติดต่อเรา: Pop up */}
            <button
              type="button"
              className="hover:text-white underline outline-none bg-transparent border-0 p-0 m-0 text-inherit cursor-pointer"
              style={{ userSelect: 'text' /* ให้คลุมดำได้เฉพาะอันนี้ */ }}
              onClick={() => setShowPopup(true)}
            >
              ติดต่อเรา
            </button>
          </div>
        </div>
      </footer>
      {/* Pop up modal */}
      {showPopup && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          style={{ zIndex: 1000 }}
          onClick={() => setShowPopup(false)}
        >
          <div
            className="bg-white rounded-xl px-8 py-7 shadow-2xl max-w-[90vw] w-full sm:w-[370px] text-zinc-900 relative flex flex-col gap-5 border border-orange-200/40"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 rounded-full p-1 text-black/50 hover:text-black transition select-none leading-none text-xl"
              style={{ fontSize: '1.4rem', lineHeight: 1 }}
              onClick={() => setShowPopup(false)}
              aria-label="ปิด"
            >
              ×
            </button>
            <div className="flex flex-col items-center gap-2">
              <h2 className="text-lg font-semibold mb-2 select-none tracking-tight text-orange-600">ติดต่อเรา</h2>
              <span className="mb-2 text-zinc-500 text-xs select-none">คุณสามารถติดต่อผู้พัฒนาดังช่องทางต่อไปนี้</span>
              <div className="w-full flex flex-col gap-4 items-center mt-2">
                {/* Email */}
                <div className="flex items-center gap-3 bg-blue-50 px-3 py-2 rounded-lg w-full shadow-sm border border-blue-100/60">
                  <svg className="text-blue-600" width={21} height={21} fill="none" viewBox="0 0 21 21">
                    <rect width="21" height="21" rx="4" fill="#EDF6FF"/>
                    <path d="M5.25 6.75h10.5a.75.75 0 01.75.75v6a.75.75 0 01-.75.75H5.25a.75.75 0 01-.75-.75v-6a.75.75 0 01.75-.75zm.75 1.5v4.32l4.42 2.65a.75.75 0 00.66 0l4.42-2.65V8.25l-4.75 2.86L6 8.25z" fill="#3381c9"/>
                  </svg>
                  <span className="select-text font-mono break-all text-blue-800">
                    Noppanatyukun@gmail.com
                  </span>
                </div>
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/noppanat.noppakouw.5/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-blue-100 hover:bg-blue-200 transition px-3 py-2 rounded-lg w-full shadow-sm border border-blue-200/60"
                  style={{ textDecoration: 'none' }}
                >
                  <FacebookIcon className="shrink-0" size={22} />
                  <span className="text-blue-800 font-medium select-text break-all">
                    Facebook: Noppanat Noppakouw
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;