import React, { useState } from 'react';
import { Divider, Popconfirm, Button, Row, Col, Tree } from 'antd';
import type { ProColumns } from '@ant-design/pro-table';
import type { TableListItem } from '../data.d';
import TableList from '@/components/ListTableList/index';
import styles from './index.less';
import { role } from '@/services/user';

export type HomeProps = {
  
};
const isSupAdmin: boolean = !!(role === 'superAdmin');
const SuperAdmin: React.FC<HomeProps> = () => {
  const [row, setRow] = useState();
  const [updateModalVisible, handleUpdateModalVisible] = useState<boolean>(false);
  const [stepFormValues, setStepFormValues] = useState({});
  const [delItemVisible, handleDelItemVisible] = useState<boolean[]>([false]);
  const [delItem, handleDelItem] = useState([]);
  const supSdminColumns: ProColumns<TableListItem>[] = [
    {
      title: 'Business',
      dataIndex: 'business',
      valueType: 'text',
      render: (dom, entity) => {
        return <a onClick={() => setRow(entity)}>{dom}</a>;
      },
    },
    {
      title: 'Group',
      dataIndex: 'group',
      valueType: 'text',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      valueType: 'text',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      valueType: 'text',
    },
    {
      title: 'Mobile',
      dataIndex: 'mobile',
      valueType: 'text',
    },
    {
      title: 'Max User',
      dataIndex: 'maxUser',
      valueType: 'text',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      valueType: 'text',
    },
    {
      title: 'Operation',
      dataIndex: 'option',
      valueType: 'option',
      render: (_, record) => [
        <a
          onClick={() => {
            handleUpdateModalVisible(true);
            setStepFormValues(record);
          }}
        >
          <Button type="primary">Edit</Button>
        </a>,
        <Divider type="vertical" />,
        <Popconfirm
          title="Are you sure delete this item?"
          visible={delItemVisible[record.key]}
          onVisibleChange={() => {
            handleDelItemVisible([true])
          }}
          onConfirm={async () => {
            // await handleRemove([record]);
            // actionRef?.current?.reloadAndRest?.();
            handleDelItem([record])
          }}
          okText="Sure"
          cancelText="Cancel"
        >
          <a href="#">
            <Button type="primary" danger>Delete</Button>
          </a>
        </Popconfirm>,
        <Divider type="vertical" />,
      ],
    },
  ];
  const adminColumns: ProColumns<TableListItem>[] = [
    {
      title: 'Name',
      dataIndex: 'name',
      valueType: 'text',
      render: (dom, entity) => {
        return <a onClick={() => setRow(entity)}>{dom}</a>;
      },
    },
    {
      title: 'Email',
      dataIndex: 'email',
      valueType: 'text',
    },
    {
      title: 'Mobile',
      dataIndex: 'mobile',
      valueType: 'text',
    },
    {
      title: 'Company',
      dataIndex: 'company',
      valueType: 'text',
    },
    {
      title: 'Group',
      dataIndex: 'group',
      valueType: 'text',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      valueType: 'text',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      valueType: 'text',
    },
    {
      title: 'Operation',
      dataIndex: 'option',
      valueType: 'option',
      render: (_, record) => [
        <a
          onClick={() => {
            handleUpdateModalVisible(true);
            setStepFormValues(record);
          }}
        >
          <Button type="primary">Edit</Button>
        </a>,
        <Divider type="vertical" />,
        <Popconfirm
          title="Are you sure delete this item?"
          visible={delItemVisible[record.key]}
          onVisibleChange={() => {
            handleDelItemVisible([true])
          }}
          onConfirm={async () => {
            // await handleRemove([record]);
            // actionRef?.current?.reloadAndRest?.();
            handleDelItem([record])
          }}
          okText="Sure"
          cancelText="Cancel"
        >
          <a href="#">
            <Button type="primary" danger>Delete</Button>
          </a>
        </Popconfirm>,
        <Divider type="vertical" />,
      ],
    },
  ];
  const createFormColumns: ProColumns<TableListItem>[] = [
    {
      title: 'Select Hardware Type',
      dataIndex: 'name',
      valueType: 'select',
    },
    {
      title: 'MAC',
      dataIndex: 'desc',
      valueType: 'text',
    },
    {
      title: 'Select Owner',
      dataIndex: 'owner',
      valueType: 'select',
    },
  ]

  const treeData = [
    {
      title: '公司a',
      key: '0-0',
      children: [
        {
          title: '部门a',
          key: '0-0-0',
          disabled: false,
          children: [
            {
              title: '人员a',
              key: '0-0-0-0',
              disableCheckbox: false,
            },
            {
              title: '人员b',
              key: '0-0-0-1',
            },
          ],
        },
        {
          title: '部门b',
          key: '0-0-1',
          children: [{ title: <span style={{ color: '#1890ff' }}>sss</span>, key: '0-0-1-0' }],
        },
      ],
    },
  ];

  return (
    <div className={styles.main}>
      <Row>
        <Col flex="300px" style={{marginRight: '20px', padding: '10px'}}>
          <Tree
            // defaultExpandedKeys={['0-0-0', '0-0-1']}
            // defaultSelectedKeys={['0-0-0', '0-0-1']}
            // defaultCheckedKeys={['0-0-0', '0-0-1']}
            onSelect={() => {}}
            onCheck={() => {}}
            treeData={treeData}
          />

          <Tree
            // defaultExpandedKeys={['0-0-0', '0-0-1']}
            // defaultSelectedKeys={['0-0-0', '0-0-1']}
            // defaultCheckedKeys={['0-0-0', '0-0-1']}
            onSelect={() => {}}
            onCheck={() => {}}
            treeData={treeData}
          />
        </Col>
        <Col flex="auto">
          <TableList 
            columns={isSupAdmin ? supSdminColumns : adminColumns}
            createFormColumns={createFormColumns}
            row={row}
            updateModalVisible={updateModalVisible}
            stepFormValues={stepFormValues}
            delItem={delItem}
            formTitle='Add Admin'
            formType='admin'
            onSetRow={() => {
              setRow(undefined)
            }}
            onEidtCancel={() => {
              handleUpdateModalVisible(false)    
            }}
            onSetStepFormValues={() => {
              setStepFormValues({})
            }}
          />
        </Col>
      </Row>
      
    </div>
  );
};

export default SuperAdmin;
