import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { StoreLayout } from './components/Layout';
import { Loading } from './components/UI';
import { HomePage, ProductsPage, ProductDetailPage, LoginPage, RegisterPage, CartPage, CheckoutPage, OrdersPage, OrderDetailPage, ProfilePage } from './pages/StorePages';
import { AdminShell, AdminDashboard, AdminProducts, AdminCategories, AdminBrands, AdminOrders, AdminCustomers, AdminStatistics } from './pages/AdminPages';

function RequireAuth({role}){const {user,token}=useAuth();if(!token)return <Navigate to="/login" replace/>;if(!user)return <Loading text="Đang xác thực tài khoản..."/>;if(role&&user.role!==role)return <Navigate to={user.role==='ADMIN'?'/admin':'/'} replace/>;return <Outlet/>;}
function AdminFrame(){return <AdminShell><Outlet/></AdminShell>;}
function AppRoutes(){return <Routes>
 <Route element={<StoreLayout/>}><Route index element={<HomePage/>}/><Route path="products" element={<ProductsPage/>}/><Route path="products/:id" element={<ProductDetailPage/>}/><Route path="login" element={<LoginPage/>}/><Route path="register" element={<RegisterPage/>}/>
 <Route element={<RequireAuth role="CUSTOMER"/>}><Route path="cart" element={<CartPage/>}/><Route path="checkout" element={<CheckoutPage/>}/><Route path="orders" element={<OrdersPage/>}/><Route path="orders/:id" element={<OrderDetailPage/>}/><Route path="profile" element={<ProfilePage/>}/></Route>
 </Route>
 <Route element={<RequireAuth role="ADMIN"/>}><Route path="/admin" element={<AdminFrame/>}><Route index element={<AdminDashboard/>}/><Route path="products" element={<AdminProducts/>}/><Route path="categories" element={<AdminCategories/>}/><Route path="brands" element={<AdminBrands/>}/><Route path="orders" element={<AdminOrders/>}/><Route path="customers" element={<AdminCustomers/>}/><Route path="statistics" element={<AdminStatistics/>}/></Route></Route>
 <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>;}
export default function App(){return <BrowserRouter><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter>;}
