import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { AppLayout } from './components/Layout';
import { useUserStore } from './store/userStore';

// 页面组件
import Dashboard from './pages/Dashboard';
import Placeholder from './pages/Placeholder';

const Login: React.FC = () => {
  // TODO: 实现登录页面
  return <div style={{ padding: 100, textAlign: 'center' }}>登录页面 - 开发中</div>;
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, fetchCurrentUser } = useUserStore();

  useEffect(() => {
    if (!isAuthenticated) {
      fetchCurrentUser();
    }
  }, []);

  const token = localStorage.getItem('access_token');
  if (!token && !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#1677ff',
          borderRadius: 6,
        },
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />

            {/* 审批中心 */}
            <Route path="approval" element={<Placeholder title="审批中心" />} />
            <Route path="approval/create" element={<Placeholder title="发起审批" />} />
            <Route path="approval/my-applications" element={<Placeholder title="我的申请" />} />
            <Route path="approval/pending" element={<Placeholder title="待我审批" />} />

            {/* 项目管理 */}
            <Route path="project" element={<Placeholder title="项目管理" />} />
            <Route path="project/:id" element={<Placeholder title="项目详情" />} />

            {/* 公告中心 */}
            <Route path="announcement" element={<Placeholder title="公告中心" />} />

            {/* 文件库 */}
            <Route path="files" element={<Placeholder title="文件库" />} />

            {/* 群聊 */}
            <Route path="chat" element={<Placeholder title="群聊" />} />

            {/* 系统管理 */}
            <Route path="admin/org" element={<Placeholder title="组织架构" />} />
            <Route path="admin/roles" element={<Placeholder title="角色权限" />} />
            <Route path="admin/logs" element={<Placeholder title="操作日志" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
};

export default App;
