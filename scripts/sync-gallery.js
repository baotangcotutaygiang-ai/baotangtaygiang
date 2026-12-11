const fs = require('fs');
const path = require('path');

const GALLERY_DIR = path.join(__dirname, '..', 'images', 'gallery');
const OUTPUT_FILE = path.join(__dirname, '..', 'gallery-data.js');
const ALLOWED_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);

let files = [];
if (fs.existsSync(GALLERY_DIR)) {
  files = fs
    .readdirSync(GALLERY_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && ALLOWED_EXT.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }));
}

const lines = files.map((fileName) => `  { src: 'images/gallery/${fileName}' }`);

const content = `// File dữ liệu thư viện ảnh dùng chung cho trang chủ và trang thư viện
// Tự động cập nhật khi thêm/xóa ảnh trong thư mục images/gallery
window.BAO_TANG_GALLERY_PHOTOS = [
${lines.join(',\n')}
];
`;

fs.writeFileSync(OUTPUT_FILE, content, 'utf8');
console.log(`Đã cập nhật gallery-data.js với ${files.length} ảnh.`);
