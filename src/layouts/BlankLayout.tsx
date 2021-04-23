import React from 'react';
import { Inspector } from 'react-dev-inspector';
import { ConfigProvider } from 'antd'; // 国际化设置
import enUS from 'antd/lib/locale/en_US';

const InspectorWrapper = process.env.NODE_ENV === 'development' ? Inspector : React.Fragment;

const Layout: React.FC = ({ children }) => {
  return <InspectorWrapper>
          <ConfigProvider locale={enUS}>{children}</ConfigProvider>
         </InspectorWrapper>;
};

export default Layout;
