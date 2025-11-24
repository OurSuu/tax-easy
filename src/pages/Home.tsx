import React from 'react';
import TaxCalculator from '../components/TaxCalculator';
import AdBanner from '../components/AdBanner';

const Home: React.FC = () => {
  return (
    // ป้องกันการ select/คลุมดำทั้งหน้า ใช้ select-none กับ div หลักและส่วน inner
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start select-none">
      
      {/* Left Sidebar (Ads) - ซ่อนในมือถือ แสดงใน PC */}
      <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-4 select-none">
        <AdBanner position="Left Sidebar 1" />
        <AdBanner position="Left Sidebar 2" />
      </aside>

      {/* Main Content (Center) */}
      <section className="col-span-1 lg:col-span-6 space-y-8 select-none">

        {/* Banner สำหรับมือถือ (แสดงเฉพาะจอมือถือ) */}
        <div className="block lg:hidden select-none">
          <AdBanner position="Mobile Top" />
        </div>

        {/* กรณี TaxCalculator ต้องการอนุญาตให้คลุมดำ ให้แก้ที่ TaxCalculator component */}
        <TaxCalculator />

        <article className="prose prose-invert prose-orange max-w-none bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 select-none">
          <h1 className="text-2xl font-bold text-orange-500 mb-4 select-none">วิธีคำนวณภาษีแม่ค้าออนไลน์ ปี 2568</h1>
          <p className="text-zinc-400 select-none">
            ระบบคำนวณนี้ออกแบบมาเพื่อพ่อค้าแม่ค้าออนไลน์โดยเฉพาะ โดยใช้หลักเกณฑ์การหักค่าใช้จ่ายแบบเหมา 
            <strong className="text-orange-400 select-none"> 60%</strong> ซึ่งเป็นวิธีที่สะดวกและรวดเร็วที่สุด...
          </p>
          {/* ... เนื้อหา SEO เพิ่มเติม ... */}
        </article>
      </section>

      {/* Right Sidebar (Ads) - ซ่อนในมือถือ แสดงใน PC */}
      <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-4 select-none">
        <AdBanner position="Right Sidebar 1" />
        <AdBanner position="Right Sidebar 2" />
      </aside>

    </div>
  );
};

export default Home;