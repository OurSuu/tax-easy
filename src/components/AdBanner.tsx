import React from 'react';

interface AdBannerProps {
  position: string; // รับค่าตำแหน่งว่าเป็น Header หรือ Footer
}

const AdBanner: React.FC<AdBannerProps> = ({ position }) => {
  return (
    <div className="w-full h-auto bg-gray-100 flex justify-center items-center py-6 my-4 border-2 border-dashed border-gray-300 rounded-lg">
      <div className="text-center">
        <p className="text-gray-500 font-bold">พื้นที่โฆษณา {position}</p>
        <p className="text-xs text-gray-400 mt-1">Google AdSense (วาง Code ตรงนี้)</p>
      </div>
    </div>
  );
};

export default AdBanner;