import {
    AlipayCircleOutlined,
    LockOutlined,
    MailOutlined,
    MobileOutlined,
    TaobaoCircleOutlined,
    UserOutlined,
    WeiboCircleOutlined,
} from '@ant-design/icons';
import { Alert, Space, Input, message, Tabs, Divider, Popconfirm, Button } from 'antd';
import React, { useState } from 'react';
import ProForm, { ProFormCaptcha, ProFormCheckbox, ProFormText } from '@ant-design/pro-form';
import type { ProColumns } from '@ant-design/pro-table';
import type { TableListItem } from '../data.d';
import { useIntl, connect, FormattedMessage } from 'umi';
import { getFakeCaptcha } from '@/services/login';
import type { Dispatch } from 'umi';
import type { StateType } from '@/models/login';
import { removeRule } from '@/components/ListTableList/service';
import type { LoginParamsType } from '@/services/login';
import type { ConnectState } from '@/models/connect';

import TableList from '@/components/ListTableList/index';

import styles from './index.less';
  
export type HomeProps = {
  dispatch: Dispatch;
  userLogin: StateType;
  submitting?: boolean;
};

const Sensors: React.FC<HomeProps> = () => {
  const [row, setRow] = useState();
  const [updateModalVisible, handleUpdateModalVisible] = useState<boolean>(false);
  const [stepFormValues, setStepFormValues] = useState({});
  const [delItemVisible, handleDelItemVisible] = useState<boolean[]>([false]);
  const [delItem, handleDelItem] = useState([]);
  const columns: ProColumns<TableListItem>[] = [
    {
      title: 'Hardware Number',
      dataIndex: 'name',
      // tip: 'Hardware Number是唯一的 key',
      formItemProps: {
        rules: [
          {
            required: true,
            message: 'Hardware Number为必填项',
          },
        ],
      },
      render: (dom, entity) => {
        return <a onClick={() => setRow(entity)}>{dom}</a>;
      },
    },
    {
      title: 'MAC',
      dataIndex: 'desc',
      valueType: 'textarea',
    },
    // {
    //   title: '服务调用次数',
    //   dataIndex: 'callNo',
    //   sorter: true,
    //   hideInForm: true,
    //   renderText: (val: string) => `${val} 万`,
    // },
    {
      title: 'Link Status',
      dataIndex: 'status',
      hideInForm: true,
      valueEnum: {
        0: { text: 'Not Linked', status: 'Default' },
        1: { text: 'Linked', status: 'Success' },
        2: { text: 'Linked', status: 'Success' },
        3: { text: 'Error', status: 'Error' },
      },
    },
    {
      title: 'Last Responce',
      dataIndex: 'updatedAt',
      sorter: true,
      valueType: 'dateTime',
      hideInForm: true,
      renderFormItem: (item, { defaultRender, ...rest }, form) => {
        const status = form.getFieldValue('status');
        if (`${status}` === '0') {
          return false;
        }
        if (`${status}` === '3') {
          return <Input {...rest} placeholder="请输入异常原因！" />;
        }
        return defaultRender(item);
      },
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
  return (
    <div className={styles.main}>
      <TableList 
        columns={columns}
        createFormColumns={createFormColumns}
        row={row}
        updateModalVisible={updateModalVisible}
        stepFormValues={stepFormValues}
        delItem={delItem}
        formTitle='Add Sensor'
        formType='sensor'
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
    </div>
  );
};

export default Sensors;
  