import React from 'react';
import { Layout as AntLayout, Menu, Avatar, Dropdown, Badge, Space, Typography } from 'antd';
import {
  DashboardOutlined,
  FileTextOutlined,
  ProjectOutlined,
  NotificationOutlined,
  FolderOpenOutlined,
  MessageOutlined,
  SettingOutlined,
  LogoutOutlined,
  UserOutlined,
  BellOutlined,
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useUserStore } from '../../store/userStore';

const { Header, Sider, Content } = AntLayout;
const { Text } = Typography;

const menuItems = [
  {
    key: '/dashboard',
    icon: <DashboardOutlined />,
    label: '工作台',
  },
  {
    key: '/approval',
    icon: <FileTextOutlined />,
    label: '审批中心',
  },
  {
    key: '/project',
    icon: <ProjectOutlined />,
    label: '项目管理',
  },
  {
    key: '/announcement',
    icon: <NotificationOutlined />,
    label: '公告中心',
  },
  {
    key: '/files',
    icon: <FolderOpenOutlined />,
    label: '文件库',
  },
  {
    key: '/chat',
    icon: <MessageOutlined />,
    label: '群聊',
  },
];

const adminMenuItems = [
  {
    key: '/admin/org',
    icon: <SettingOutlined />,
    label: '组织架构',
  },
  {
    key: '/admin/roles',
    icon: <SettingOutlined />,
    label: '角色权限',
  },
  {
    key: '/admin/logs',
    icon: <SettingOutlined />,
    label: '操作日志',
  },
];

const AppLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useUserStore();

  const handleMenuClick = (info: { key: string }) => {
    navigate(info.key);
  };

  const userMenuItems = [
    { key: 'profile', label: '个人信息', icon: <UserOutlined /> },
    { key: 'change-password', label: '修改密码' },
    { type: 'divider' as const },
    {
      key: 'logout',
      label: '退出登录',
      icon: <LogoutOutlined />,
      danger: true,
    },
  ];

  const handleUserMenuClick = async (info: { key: string }) => {
    if (info.key === 'logout') {
      await logout();
      navigate('/login');
    }
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Sider theme="light" collapsible>
        <div style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid #f0f0f0',
        }}>
          <Text strong style={{ fontSize: 18 }}>内部OA系统</Text>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          defaultOpenKeys={['/approval', '/project']}
          items={[
            ...menuItems,
            ...(isAdmin ? adminMenuItems : []),
          ]}
          onClick={handleMenuClick}
          style={{ borderRight: 0 }}
        />
      </Sider>
      <AntLayout>
        <Header style={{
          background: '#fff',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          borderBottom: '1px solid #f0f0f0',
        }}>
          <Space size="middle">
            <Badge count={3} size="small">
              <BellOutlined style={{ fontSize: 18, cursor: 'pointer' }} />
            </Badge>
            <Dropdown menu={{ items: userMenuItems, onClick: handleUserMenuClick }}>
              <Space style={{ cursor: 'pointer' }}>
                <Avatar size="small" icon={<UserOutlined />} />
                <Text>{user?.name || '用户'}</Text>
              </Space>
            </Dropdown>
          </Space>
        </Header>
        <Content style={{ margin: 24, background: '#fff', borderRadius: 8, padding: 24, minHeight: 280 }}>
          <Outlet />
        </Content>
      </AntLayout>
    </AntLayout>
  );
};

export default AppLayout;
