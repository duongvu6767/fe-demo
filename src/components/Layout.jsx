import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, UserRound, Menu, LogOut, LayoutDashboard, Smartphone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import React, { useState } from 'react';

export function StoreLayout() {
  const { user, logout, isAdmin } = useAuth();
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();
  const search = (e) => { e.preventDefault(); navigate(`/products?keyword=${encodeURIComponent(keyword)}`); };
  return <div className="site-shell">
    <div className="topline">PHONESTORE · CÔNG NGHỆ TRONG TẦM TAY <span>Hỗ trợ khách hàng: 1900 0000</span></div>
    <header className="store-header"><Link className="brand" to="/"><span className="brand-mark"><Smartphone size={21}/></span><span>PHONE<span className="brand-light">STORE</span></span></Link>
      <form className="searchbar" onSubmit={search}><Search size={18}/><input value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder="Bạn muốn tìm điện thoại nào?"/><button aria-label="Tìm kiếm">Tìm kiếm</button></form>
      <nav className="header-actions"><Link to="/cart" className="icon-link"><ShoppingBag size={20}/><span>Giỏ hàng</span></Link>{user ? <div className="user-menu"><Link to={isAdmin?'/admin':'/profile'} className="icon-link"><UserRound size={20}/><span>{user.username || 'Tài khoản'}</span></Link><button className="ghost-icon" title="Đăng xuất" onClick={()=>{logout();navigate('/');}}><LogOut size={17}/></button></div> : <Link to="/login" className="icon-link"><UserRound size={20}/><span>Đăng nhập</span></Link>}</nav>
    </header>
    <nav className="main-nav"><div className="nav-inner"><NavLink to="/">Trang chủ</NavLink><NavLink to="/products">Điện thoại</NavLink><NavLink to="/orders">Đơn hàng của tôi</NavLink>{isAdmin&&<NavLink to="/admin"><LayoutDashboard size={15}/> Quản trị</NavLink>}</div></nav>
    <main className="main-content"><Outlet/></main>
    <footer className="footer"><div className="footer-inner"><div><Link className="brand footer-brand" to="/"><span className="brand-mark"><Smartphone size={20}/></span>PHONE<span className="brand-light">STORE</span></Link><p>Điện thoại chính hãng · Dịch vụ tận tâm</p></div><div><b>Thông tin</b><p>Chính sách bảo hành</p><p>Chính sách đổi trả</p></div><div><b>Hỗ trợ</b><p>Hotline: 1900 0000</p><p>Email: support@phonestore.vn</p></div></div><div className="copyright">© 2026 PhoneStore. Giao diện phục vụ đồ án học phần.</div></footer>
  </div>;
}

export function AdminLayout({ children }) { return <div className="admin-wrap">{children}</div>; }
