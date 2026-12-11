import React from 'react';
// PhoneStore demo API: toàn bộ dữ liệu được lưu trên trình duyệt (localStorage).
// Không cần Spring Boot, MySQL hay file .env để chạy giao diện.
export const TOKEN_KEY = 'phonestore_token';
export const USER_KEY = 'phonestore_user';
const DB_KEY = 'phonestore_demo_database_v1';

const seed = () => ({
  categories: [
    { id: 1, name: 'Điện thoại', description: 'Điện thoại thông minh' },
    { id: 2, name: 'Điện thoại gập', description: 'Smartphone màn hình gập' },
    { id: 3, name: 'Máy tính bảng', description: 'Tablet phục vụ học tập và giải trí' },
  ],
  brands: [
    { id: 1, name: 'Apple', logo: '' }, { id: 2, name: 'Samsung', logo: '' },
    { id: 3, name: 'Xiaomi', logo: '' }, { id: 4, name: 'OPPO', logo: '' },
  ],
  products: [
    { id: 1, name: 'iPhone 16 Pro Max 256GB', price: 34990000, stock: 18, description: 'Thiết kế titan cao cấp, hiệu năng mạnh mẽ và hệ thống camera chuyên nghiệp. Phù hợp cho công việc, sáng tạo nội dung và giải trí.', specs: 'Màn hình Super Retina XDR 6.9 inch · Chip A18 Pro · Camera 48MP · Bộ nhớ 256GB', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=900', categoryId: 1, brandId: 1, status: 'DANG_BAN' },
    { id: 2, name: 'Samsung Galaxy S25 Ultra', price: 29990000, stock: 12, description: 'Flagship Android với màn hình lớn, camera độ phân giải cao và bút S Pen tiện dụng.', specs: 'Dynamic AMOLED 2X · Snapdragon 8 Elite · Camera 200MP · 256GB', image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=900', categoryId: 1, brandId: 2, status: 'DANG_BAN' },
    { id: 3, name: 'Xiaomi 15 5G', price: 19990000, stock: 25, description: 'Điện thoại nhỏ gọn, hiệu năng cao, camera chất lượng và sạc nhanh.', specs: 'AMOLED 6.36 inch · Snapdragon 8 Elite · 512GB', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=900', categoryId: 1, brandId: 3, status: 'DANG_BAN' },
    { id: 4, name: 'OPPO Reno13 5G', price: 14990000, stock: 20, description: 'Thiết kế thanh lịch, camera chân dung đẹp và trải nghiệm mượt mà.', specs: 'AMOLED 6.59 inch · 12GB RAM · 256GB', image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900', categoryId: 1, brandId: 4, status: 'DANG_BAN' },
    { id: 5, name: 'Samsung Galaxy Z Flip6', price: 22990000, stock: 9, description: 'Điện thoại gập nhỏ gọn với thiết kế cá tính và màn hình FlexWindow.', specs: 'Màn hình gập 6.7 inch · Snapdragon 8 Gen 3 · 256GB', image: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=900', categoryId: 2, brandId: 2, status: 'DANG_BAN' },
    { id: 6, name: 'iPhone 15 128GB', price: 16990000, stock: 30, description: 'Lựa chọn cân bằng giữa hiệu năng, camera và thiết kế nhỏ gọn.', specs: 'OLED 6.1 inch · A16 Bionic · Camera kép 48MP · 128GB', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=900', categoryId: 1, brandId: 1, status: 'DANG_BAN' },
    { id: 7, name: 'Xiaomi Pad 7', price: 8990000, stock: 14, description: 'Máy tính bảng màn hình lớn dành cho học tập, làm việc và giải trí.', specs: 'Màn hình 11.2 inch · 8GB RAM · 128GB', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=900', categoryId: 3, brandId: 3, status: 'DANG_BAN' },
    { id: 8, name: 'Samsung Galaxy A56 5G', price: 10990000, stock: 22, description: 'Smartphone tầm trung với màn hình đẹp, pin bền và camera đa dụng.', specs: 'Super AMOLED 6.7 inch · 8GB RAM · 256GB', image: 'https://images.unsplash.com/photo-1511709268805-8e9c7e5d5f6a?w=900', categoryId: 1, brandId: 2, status: 'DANG_BAN' },
  ],
  users: [
    { id: 1, username: 'admin', password: '123456', role: 'ADMIN', email: 'admin@phonestore.vn', fullName: 'Quản trị viên', phone: '0900000000', address: 'Hà Nội', status: 'HOAT_DONG' },
    { id: 2, username: 'customer', password: '123456', role: 'CUSTOMER', email: 'customer@gmail.com', fullName: 'Nguyễn Văn An', phone: '0912345678', address: 'Cầu Giấy, Hà Nội', status: 'HOAT_DONG' },
  ], carts: {}, orders: [], nextProductId: 9, nextUserId: 3, nextOrderId: 1,
});

function readDB() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* tạo lại dữ liệu mẫu nếu dữ liệu trình duyệt lỗi */ }
  const initial = seed();
  localStorage.setItem(DB_KEY, JSON.stringify(initial));
  return initial;
}
function writeDB(db) { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
function currentUser(db) {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return null;
  const id = Number(String(token).replace('demo-token-', ''));
  return db.users.find(u => u.id === id) || null;
}
function publicUser(u) { const { password, ...safe } = u; return safe; }
function fail(message, status = 400) { const e = new Error(message); e.response = { status, data: { message } }; throw e; }
function page(items, params = {}) {
  const size = Math.max(1, Number(params.size || 12));
  const totalElements = items.length;
  const totalPages = Math.max(1, Math.ceil(totalElements / size));
  const current = Math.min(Math.max(0, Number(params.page || 0)), totalPages - 1);
  return { content: items.slice(current * size, (current + 1) * size), page: current, size, totalPages, totalElements };
}
function productView(db, p) {
  const category = db.categories.find(c => c.id === Number(p.categoryId));
  const brand = db.brands.find(b => b.id === Number(p.brandId));
  return { ...p, category: category || null, brand: brand || null, categoryName: category?.name || 'Chưa phân loại', brandName: brand?.name || 'Chưa có thương hiệu' };
}
function cartView(db, user) {
  const entries = db.carts[user.id] || [];
  const items = entries.map(entry => {
    const p = db.products.find(x => x.id === entry.productId);
    if (!p) return null;
    return { itemId: entry.productId, productId: p.id, name: p.name, image: p.image, price: p.price, quantity: entry.quantity, subtotal: p.price * entry.quantity };
  }).filter(Boolean);
  return { items, totalAmount: items.reduce((sum, x) => sum + x.subtotal, 0) };
}
function orderView(db, o) { return { ...o, items: o.items.map(x => ({ ...x })) }; }

async function request(method, rawUrl, config = {}) {
  await new Promise(resolve => setTimeout(resolve, 120));
  const url = rawUrl.split('?')[0];
  const params = config.params || {};
  const body = config.data || {};
  const db = readDB();
  const user = currentUser(db);
  const admin = user?.role === 'ADMIN';
  const customer = user?.role === 'CUSTOMER';
  const result = (data) => ({ data });
  const needUser = () => { if (!user) fail('Vui lòng đăng nhập để tiếp tục.', 401); return user; };
  const needAdmin = () => { if (!admin) fail('Bạn không có quyền thực hiện chức năng này.', 403); };

  if (method === 'POST' && url === '/auth/login') {
    const found = db.users.find(u => u.username.toLowerCase() === String(body.username || '').toLowerCase() && u.password === body.password);
    if (!found) fail('Tên đăng nhập hoặc mật khẩu không chính xác.', 401);
    if (found.status === 'BI_KHOA') fail('Tài khoản đã bị khóa.', 403);
    const token = `demo-token-${found.id}`;
    return result({ token, user: publicUser(found) });
  }
  if (method === 'GET' && url === '/auth/me') { needUser(); return result(publicUser(user)); }
  if (method === 'POST' && url === '/auth/register') {
    if (db.users.some(u => u.username === body.username || u.email === body.email)) fail('Tên đăng nhập hoặc email đã được sử dụng.');
    const created = { id: db.nextUserId++, role: 'CUSTOMER', status: 'HOAT_DONG', ...body };
    db.users.push(created); writeDB(db); return result(publicUser(created));
  }
  if (method === 'PUT' && url === '/auth/change-password') {
    needUser(); if (user.password !== body.oldPassword) fail('Mật khẩu hiện tại không đúng.');
    if (!body.newPassword || body.newPassword.length < 6) fail('Mật khẩu mới cần ít nhất 6 ký tự.');
    user.password = body.newPassword; writeDB(db); return result({ message: 'Đổi mật khẩu thành công.' });
  }

  if (url === '/categories' || url.startsWith('/categories/')) {
    if (method === 'GET' && url === '/categories') return result(db.categories);
    needAdmin();
    if (method === 'POST') { const x = { id: Math.max(0, ...db.categories.map(v => v.id)) + 1, ...body }; db.categories.push(x); writeDB(db); return result(x); }
    const id = Number(url.split('/').pop());
    if (method === 'PUT') { const x = db.categories.find(v => v.id === id); if (!x) fail('Không tìm thấy danh mục.', 404); Object.assign(x, body); writeDB(db); return result(x); }
    if (method === 'DELETE') { db.categories = db.categories.filter(v => v.id !== id); writeDB(db); return result({}); }
  }
  if (url === '/brands' || url.startsWith('/brands/')) {
    if (method === 'GET' && url === '/brands') return result(db.brands);
    needAdmin();
    if (method === 'POST') { const x = { id: Math.max(0, ...db.brands.map(v => v.id)) + 1, ...body }; db.brands.push(x); writeDB(db); return result(x); }
    const id = Number(url.split('/').pop());
    if (method === 'PUT') { const x = db.brands.find(v => v.id === id); if (!x) fail('Không tìm thấy thương hiệu.', 404); Object.assign(x, body); writeDB(db); return result(x); }
    if (method === 'DELETE') { db.brands = db.brands.filter(v => v.id !== id); writeDB(db); return result({}); }
  }
  if (url === '/products' && method === 'GET') {
    let items = db.products.filter(p => p.status !== 'NGUNG_BAN' || admin);
    if (params.keyword) items = items.filter(p => p.name.toLowerCase().includes(String(params.keyword).toLowerCase()));
    if (params.categoryId) items = items.filter(p => p.categoryId === Number(params.categoryId));
    if (params.brandId) items = items.filter(p => p.brandId === Number(params.brandId));
    if (params.minPrice) items = items.filter(p => p.price >= Number(params.minPrice));
    if (params.maxPrice) items = items.filter(p => p.price <= Number(params.maxPrice));
    if (params.status && params.status !== 'ALL') items = items.filter(p => p.status === params.status);
    if (params.sort === 'price,asc') items.sort((a,b) => a.price-b.price);
    if (params.sort === 'price,desc') items.sort((a,b) => b.price-a.price);
    if (params.sort === 'createdAt,desc') items.reverse();
    return result({ ...page(items, params), content: page(items, params).content.map(p => productView(db,p)) });
  }
  if (url.startsWith('/products/')) {
    const id = Number(url.split('/').pop());
    if (method === 'GET') { const p = db.products.find(x => x.id === id); if (!p) fail('Không tìm thấy sản phẩm.', 404); return result(productView(db,p)); }
    needAdmin();
    if (method === 'PUT') { const p = db.products.find(x => x.id === id); if (!p) fail('Không tìm thấy sản phẩm.', 404); Object.assign(p, body); writeDB(db); return result(productView(db,p)); }
    if (method === 'DELETE') { const p = db.products.find(x => x.id === id); if (p) p.status = 'NGUNG_BAN'; writeDB(db); return result({}); }
  }
  if (url === '/products' && method === 'POST') {
    needAdmin(); const p = { id: db.nextProductId++, ...body }; db.products.push(p); writeDB(db); return result(productView(db,p));
  }

  if (url === '/cart' && method === 'GET') { needUser(); return result(cartView(db,user)); }
  if (url === '/cart/items' && method === 'POST') {
    needUser(); const p = db.products.find(x => x.id === Number(body.productId)); if (!p || p.status !== 'DANG_BAN') fail('Sản phẩm hiện không khả dụng.');
    const list = db.carts[user.id] || []; const found = list.find(x => x.productId === p.id);
    if (found) found.quantity = Math.min(p.stock, found.quantity + Number(body.quantity || 1)); else list.push({ productId: p.id, quantity: Math.min(p.stock, Number(body.quantity || 1)) });
    db.carts[user.id] = list; writeDB(db); return result(cartView(db,user));
  }
  if (url.startsWith('/cart/items/')) {
    needUser(); const id = Number(url.split('/').pop()); let list = db.carts[user.id] || [];
    if (method === 'PUT') { const x = list.find(v => v.productId === id); if (!x) fail('Sản phẩm không còn trong giỏ.'); x.quantity = Math.max(1, Number(body.quantity || 1)); }
    if (method === 'DELETE') list = list.filter(v => v.productId !== id);
    db.carts[user.id] = list; writeDB(db); return result(cartView(db,user));
  }
  if (url === '/customers/me' && method === 'GET') { needUser(); return result(publicUser(user)); }
  if (url === '/customers/me' && method === 'PUT') { needUser(); Object.assign(user, body); writeDB(db); return result(publicUser(user)); }
  if (url === '/customers' && method === 'GET') {
    needAdmin(); let list = db.users.filter(u => u.role === 'CUSTOMER');
    if (params.keyword) { const q = String(params.keyword).toLowerCase(); list = list.filter(u => [u.fullName,u.email,u.phone].some(v => String(v || '').toLowerCase().includes(q))); }
    return result({ ...page(list,params), content: page(list,params).content.map(publicUser).map(u => ({ ...u, customerName: u.fullName })) });
  }
  if (url.startsWith('/customers/') && url.endsWith('/status') && method === 'PATCH') {
    needAdmin(); const id = Number(url.split('/')[2]); const c = db.users.find(u => u.id === id); if (!c) fail('Không tìm thấy khách hàng.',404); c.status = body.status; writeDB(db); return result(publicUser(c));
  }
  if (url === '/orders' && method === 'POST') {
    needUser(); if (!customer) fail('Chỉ tài khoản khách hàng mới có thể đặt hàng.',403);
    const cart = cartView(db,user); if (!cart.items.length) fail('Giỏ hàng đang trống.');
    const order = { id: db.nextOrderId++, customerId: user.id, customerName: user.fullName, orderDate: new Date().toISOString(), totalAmount: cart.totalAmount, status: 'CHO_XAC_NHAN', ...body, items: cart.items.map(i => ({ name: i.name, quantity: i.quantity, unitPrice: i.price })), history: [{ newStatus: 'CHO_XAC_NHAN', time: new Date().toISOString(), performedBy: user.fullName, note: 'Đơn hàng được tạo.' }] };
    db.orders.unshift(order); db.carts[user.id] = []; writeDB(db); return result(orderView(db,order));
  }
  if (url === '/orders/my-orders' && method === 'GET') { needUser(); let list = db.orders.filter(o => o.customerId === user.id); if (params.status) list = list.filter(o => o.status === params.status); return result(page(list,params)); }
  if (url === '/orders' && method === 'GET') { needAdmin(); let list = db.orders.slice(); if (params.status) list = list.filter(o => o.status === params.status); return result(page(list,params)); }
  if (url.startsWith('/orders/')) {
    needUser(); const parts = url.split('/'); const id = Number(parts[2]); const order = db.orders.find(o => o.id === id && (admin || o.customerId === user.id)); if (!order) fail('Không tìm thấy đơn hàng.',404);
    if (parts[3] === 'history' && method === 'GET') return result(order.history || []);
    if (parts[3] === 'cancel' && method === 'PATCH') { if (order.status !== 'CHO_XAC_NHAN') fail('Chỉ có thể hủy đơn đang chờ xác nhận.'); order.status = 'HUY'; order.history.push({ newStatus:'HUY', time:new Date().toISOString(), performedBy:user.fullName || user.username, note:'Khách hàng hủy đơn.' }); writeDB(db); return result(orderView(db,order)); }
    if (parts[3] === 'status' && method === 'PATCH') { needAdmin(); order.status = body.status; order.history.push({ newStatus:body.status, time:new Date().toISOString(), performedBy:user.username, note:body.note || '' }); writeDB(db); return result(orderView(db,order)); }
    if (parts.length === 3 && method === 'GET') return result(orderView(db,order));
  }
  if (url === '/statistics/revenue' && method === 'GET') {
    needAdmin(); const completed = db.orders.filter(o => o.status === 'HOAN_THANH');
    const totalRevenue = completed.reduce((s,o) => s + o.totalAmount,0);
    const top = {};
    completed.forEach(o => o.items.forEach(i => { top[i.name] = (top[i.name] || 0) + i.quantity; }));
    const topProducts = Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([name,quantitySold],i)=>({ productId:i+1,name,quantitySold }));
    const data = completed.map(o => ({ label: new Date(o.orderDate).toLocaleDateString('vi-VN'), revenue:o.totalAmount, orders:1 }));
    return result({ totalRevenue,totalOrders:completed.length,topProducts,data });
  }
  fail(`Chức năng demo chưa được cấu hình: ${method} ${url}`, 404);
}

export const api = {
  get: (url, config) => request('GET',url,config),
  post: (url, data, config) => request('POST',url,{ ...config, data }),
  put: (url, data, config) => request('PUT',url,{ ...config, data }),
  patch: (url, data, config) => request('PATCH',url,{ ...config, data }),
  delete: (url, config) => request('DELETE',url,config),
};

export function getErrorMessage(error) {
  return error?.response?.data?.message || error?.message || 'Có lỗi xảy ra. Vui lòng thử lại.';
}
export const money = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Number(value || 0));
export const unwrapPage = (data) => Array.isArray(data) ? data : (data?.content || []);
