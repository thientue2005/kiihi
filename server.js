const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const app = express();
app.use(express.json());

// Kết nối MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'your_password',
    database: 'QuanLySanPhamDB'
});

// Form Đăng nhập & Kiểm tra + Băm mật khẩu
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    // Kiểm tra tính đúng đắn dữ liệu đầu vào (Validation)
    if (!username || !password) {
        return res.status(400).json({ message: "Tài khoản và mật khẩu không được để trống!" });
    }

    db.query('SELECT * FROM users WHERE username = ?', [username], async (err, results) => {
        if (results.length === 0) return res.status(400).json({ message: "Tài khoản không tồn tại!" });
        // So sánh mật khẩu băm
        const isMatch = await bcrypt.compare(password, results[0].password);
        if (!isMatch) return res.status(400).json({ message: "Sai mật khẩu!" });
        res.json({ message: "Đăng nhập thành công!" });
    });
});

// CRUD Sản phẩm (Ví dụ chức năng Lấy danh sách - Read)
app.get('/api/products', (req, res) => {
    db.query('SELECT * FROM products', (err, results) => {
        res.json(results);
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));
