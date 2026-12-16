const mongoose = require('mongoose');

const uri = 'mongodb+srv://Duc_mongodb:Duc5112007@cluster0.k3wdesi.mongodb.net/test?retryWrites=true&w=majority';
const Cat = mongoose.model('Cat', { name: String });

async function run() {
  try {
    console.log('Đang kết nối tới MongoDB Atlas...');
    await mongoose.connect(uri);
    console.log('Kết nối thành công!');

    // 1. CREATE: Tạo thêm một mèo mới
    const created = await Cat.create({ name: 'Mimi' });
    console.log('\n[1. CREATE] Đã tạo:', created);

    // 2. READ: Đọc toàn bộ document trong collection cats
    const allCats = await Cat.find();
    console.log('\n[2. READ] Danh sách hiện tại:', allCats);

    // 3. UPDATE: Đổi tên bản ghi vừa tạo
    const updated = await Cat.updateOne(
      { _id: created._id },
      { $set: { name: 'Mimi Updated' } }
    );
    console.log('\n[3. UPDATE] Kết quả sửa:', updated);

    // Đọc lại sau khi sửa để kiểm tra
    const afterUpdate = await Cat.findById(created._id);
    console.log('Sau khi sửa:', afterUpdate);

    // 4. DELETE: Xóa bản ghi 'Mimi Updated' (giữ lại 'Zildjian' ban đầu)
    const deleted = await Cat.deleteOne({ _id: created._id });
    console.log('\n[4. DELETE] Kết quả xóa:', deleted);
  } catch (err) {
    console.error('Lỗi:', err);
  } finally {
    await mongoose.disconnect();
    console.log('\nĐã ngắt kết nối.');
  }
}

run();