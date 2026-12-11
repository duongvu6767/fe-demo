import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, LoaderCircle, PackageSearch } from 'lucide-react';
export function Loading({ text='Đang tải dữ liệu...' }) { return <div className="loading"><LoaderCircle className="spin" size={24}/>{text}</div>; }
export function ErrorState({ message, onRetry }) { return <div className="state-card"><AlertCircle size={28}/><p>{message}</p>{onRetry&&<button className="btn btn-dark" onClick={onRetry}>Thử lại</button>}</div>; }
export function Empty({ title='Chưa có dữ liệu', text='Nội dung sẽ hiển thị tại đây khi có dữ liệu.' }) { return <div className="empty-state"><PackageSearch size={36}/><b>{title}</b><span>{text}</span></div>; }
export function ProductCard({ product }) {
  return <Link to={`/products/${product.id}`} className="product-card"><div className="product-image">{product.image?<img src={product.image} alt={product.name} onError={e=>{e.currentTarget.style.display='none';}}/>:<div className="image-placeholder"><PackageSearch size={42}/></div>}<span className="stock-tag">{product.stock>0?'Còn hàng':'Hết hàng'}</span></div><div className="product-info"><span className="product-brand">{product.brandName || 'PhoneStore'} · {product.categoryName || 'Điện thoại'}</span><h3>{product.name}</h3><div className="product-price">{Number(product.price||0).toLocaleString('vi-VN')} ₫</div><span className="product-cta">Xem chi tiết <span>↗</span></span></div></Link>;
}
export function Pagination({ page, totalPages, onChange }) { if (!totalPages || totalPages<2) return null; return <div className="pagination"><button disabled={page<=0} onClick={()=>onChange(page-1)}>Trước</button><span>Trang {page+1} / {totalPages}</span><button disabled={page>=totalPages-1} onClick={()=>onChange(page+1)}>Sau</button></div>; }
export const statusLabel = (s) => ({CHO_XAC_NHAN:'Chờ xác nhận',DA_XAC_NHAN:'Đã xác nhận',DANG_GIAO:'Đang giao',HOAN_THANH:'Hoàn thành',HUY:'Đã hủy',DANG_BAN:'Đang bán',NGUNG_BAN:'Ngừng bán',HOAT_DONG:'Hoạt động',BI_KHOA:'Bị khóa'}[s] || s || '—');
