import React from 'react';
import { Card, Row, Col, List, Tag, Statistic, Typography } from 'antd';
import { FileTextOutlined, ProjectOutlined, BellOutlined } from '@ant-design/icons';

const { Title } = Typography;

const Dashboard: React.FC = () => {
  const pendingApprovals = [
    { id: '1', title: "张三的报销申请", type: '报销', status: 'pending' },
    { id: '2', title: "李四的采购申请", type: '采购', status: 'pending' },
    { id: '3', title: "王五的合同审批", type: '合同', status: 'pending' },
  ];

  const recentAnnouncements = [
    { id: '1', title: '五一放假通知', date: '2026-05-20' },
    { id: '2', title: '6月排班表', date: '2026-05-25' },
  ];

  const myTasks = [
    { id: '1', title: '图纸修改', status: 'in_progress', project: '产品A' },
    { id: '2', title: '报价单整理', status: 'todo', project: '采购项目' },
    { id: '3', title: '合同归档', status: 'done', project: '行政项目' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo': return 'default';
      case 'in_progress': return 'processing';
      case 'done': return 'success';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'todo': return '待处理';
      case 'in_progress': return '进行中';
      case 'done': return '已完成';
      default: return status;
    }
  };

  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>工作台</Title>
      <Row gutter={[24, 24]}>
        {/* 统计卡片 */}
        <Col span={8}>
          <Card>
            <Statistic title="待办审批" value={3} prefix={<FileTextOutlined />} valueStyle={{ color: '#faad14' }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title="我的任务" value={5} prefix={<ProjectOutlined />} valueStyle={{ color: '#1890ff' }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title="未读公告" value={2} prefix={<BellOutlined />} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>

        {/* 待办审批 */}
        <Col span={12}>
          <Card title="待办审批">
            <List
              dataSource={pendingApprovals}
              renderItem={(item) => (
                <List.Item extra={<Tag color="orange">{item.type}</Tag>}>
                  {item.title}
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* 最近公告 */}
        <Col span={12}>
          <Card title="最近公告">
            <List
              dataSource={recentAnnouncements}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta title={item.title} description={item.date} />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* 我的任务 */}
        <Col span={24}>
          <Card title="我的任务">
            <List
              dataSource={myTasks}
              renderItem={(item) => (
                <List.Item extra={<Tag color={getStatusColor(item.status)}>{getStatusText(item.status)}</Tag>}>
                  <List.Item.Meta
                    title={item.title}
                    description={`项目: ${item.project}`}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
