/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}", /* บรรทัดนี้สำคัญมาก ห้ามขาด! */
    ],
    theme: {
      extend: {},
    },
    plugins: [
      require('@tailwindcss/typography'), /* ถ้า Error ตรงนี้ ให้ลบบรรทัดนี้ทิ้ง หรือลง npm install -D @tailwindcss/typography เพิ่ม */
    ],
  }