import {
    AlipayCircleOutlined,
    LockOutlined,
    MailOutlined,
    MobileOutlined,
    TaobaoCircleOutlined,
    UserOutlined,
    WeiboCircleOutlined,
  } from '@ant-design/icons';
  import { Alert, Space, message, Tabs } from 'antd';
  import React, { useState } from 'react';
  import ProForm, { ProFormCaptcha, ProFormCheckbox, ProFormText } from '@ant-design/pro-form';
  import { useIntl, connect, FormattedMessage } from 'umi';
  import { getFakeCaptcha } from '@/services/login';
  import type { Dispatch } from 'umi';
  import type { StateType } from '@/models/login';
  import type { LoginParamsType } from '@/services/login';
  import type { ConnectState } from '@/models/connect';
  
  import styles from './index.less';
  
  export type HomeProps = {
    dispatch: Dispatch;
    userLogin: StateType;
    submitting?: boolean;
  };
  
  
  const WaterScheduels: React.FC<HomeProps> = () => {
  
    return (
      <div className={styles.main}>
        WaterScheduels
      </div>
    );
  };
  
  export default WaterScheduels;
  