import React from 'react';
import { Typography } from 'antd';

const { Title } = Typography;

const Placeholder: React.FC<{ title: string }> = ({ title }) => (
  <div style={{ textAlign: 'center', padding: '80px 0' }}>
    <Title level={3} type="secondary">{title}</Title>
    <p style={{ color: '#999' }}>功能开发中，敬请期待...</p>
  </div>
);

export default Placeholder;
