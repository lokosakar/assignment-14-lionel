"use client"

import React from 'react';
import { Form, Input, Select, Button, message } from 'antd';
import { SmileOutlined, CheckCircleOutlined } from '@ant-design/icons';

const { TextArea } = Input;
const { Option } = Select;

const App = () => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    message.success({
      content: 'Registration submitted successfully!',
      icon: <CheckCircleOutlined style={{ color: '#87d068' }} />,
    });
    console.log('Received values:', values);
    form.resetFields();
  };

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      background: 'linear-gradient(to bottom right, #e0f2fe, #e0f7fa, #ecfdf5)',
      fontFamily: 'sans-serif'
    }}>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/antd/4.24.15/antd.min.css" />
      <div style={{
        backgroundColor: 'white',
        padding: '2.5rem',
        borderRadius: '2rem',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        width: '100%',
        maxWidth: '40rem',
        border: '1px solid #f0f0f0'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <SmileOutlined id="bouncing-icon" style={{ fontSize: '3rem', color: '#3b82f6', marginBottom: '0.5rem' }} />
          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1f2937', letterSpacing: '0.05em' }}>
            Extracurricular Registration
          </h1>
          <p style={{ color: '#6b7280', marginTop: '0.5rem', fontSize: '1rem' }}>
            Join your favorite activity and be a part of the team!
          </p>
        </div>
        <Form
          form={form}
          name="registration_form"
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
          size="large"
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          <Form.Item
            label={<span style={{ fontWeight: 600, color: '#374151' }}>Student Name</span>}
            name="studentName"
            rules={[
              {
                required: true,
                message: 'Please input your Student Name!',
              },
            ]}
          >
            <Input
              placeholder="Your Full Name"
              style={{ borderRadius: '0.75rem' }}
            />
          </Form.Item>

          <Form.Item
            label={<span style={{ fontWeight: 600, color: '#374151' }}>Grade</span>}
            name="grade"
            rules={[
              {
                required: true,
                message: 'Please select your Grade!',
              },
            ]}
          >
            <Select
              placeholder="Select your Grade"
              style={{ borderRadius: '0.75rem' }}
            >
              <Option value="X">X</Option>
              <Option value="XI">XI</Option>
              <Option value="XII">XII</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label={<span style={{ fontWeight: 600, color: '#374151' }}>Extracurricular Activity</span>}
            name="activity"
            rules={[
              {
                required: true,
                message: 'Please select an Activity!',
              },
            ]}
          >
            <Select
              placeholder="Select an Activity"
              style={{ borderRadius: '0.75rem' }}
            >
              <Option value="basketball">Basketball</Option>
              <Option value="futsal">Futsal</Option>
              <Option value="music">Music</Option>
              <Option value="flag_raising_team">Flag Raising Team</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label={<span style={{ fontWeight: 600, color: '#374151' }}>Reason for Joining</span>}
            name="reason"
            rules={[
              {
                required: true,
                message: 'Please input your reason!',
              },
              {
                min: 10,
                message: 'Reason must be at least 10 characters long!',
              },
            ]}
          >
            <TextArea
              rows={4}
              placeholder="Why do you want to join this activity?"
              style={{ borderRadius: '0.75rem' }}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              style={{
                width: '100%',
                backgroundColor: '#3b82f6',
                borderColor: '#3b82f6',
                color: 'white',
                fontWeight: 'bold',
                padding: '0.75rem',
                height: 'auto',
                borderRadius: '9999px',
                marginTop: '0.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                transition: 'all 0.3s ease-in-out',
                transform: 'scale(1)',
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              Register
            </Button>
          </Form.Item>
        </Form>
      </div>
      <style>
        {`
          @keyframes bounce {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-5px);
            }
          }
          #bouncing-icon {
            animation: bounce 1s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
};

export default App;
