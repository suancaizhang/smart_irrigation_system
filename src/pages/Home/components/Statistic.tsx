import { InfoCircleOutlined } from '@ant-design/icons';
import { Col, Row, Tooltip, Card, Avatar } from 'antd';

import { FormattedMessage } from 'umi';
import React from 'react';
import numeral from 'numeral';
import { ChartCard, MiniArea, MiniBar, MiniProgress, Field } from './Charts';
import type { VisitDataType } from '../data.d';
import Trend from './Trend';
import Yuan from '../utils/Yuan';
import styles from '../style.less';
import { divide } from 'lodash';

const topColResponsiveProps = {
  xs: 24,
  sm: 12,
  md: 12,
  lg: 12,
  xl: 6,
  style: { marginBottom: 24,display: 'flex', justifyContent: 'center', textAlign: 'center' },
};

const { Meta } = Card;

const Statistic = ({ loading, visitData }: { loading: boolean; visitData: VisitDataType[] }) => (
  <Card
    title="Statistic"
    style={{
      marginBottom: 24,
    }}
  >
    <Row gutter={24}>
      <Col {...topColResponsiveProps}>
        <ChartCard
          bordered={false}
          title={
            <FormattedMessage id="home.statistic.zones" defaultMessage="Total Sales" />
          }
          temperature="3"
          loading={loading}
          contentHeight={46}
        >
          
        </ChartCard>
      </Col>

      <Col {...topColResponsiveProps}>
        <ChartCard
          bordered={false}
          title={
            <FormattedMessage id="home.statistic.soil.sensors" defaultMessage="Total Sales" />
          }
          temperature="66"
          loading={loading}
          contentHeight={46}
        >
          
        </ChartCard>
      </Col>

      <Col {...topColResponsiveProps}>
        <ChartCard
          bordered={false}
          title={
            <FormattedMessage id="home.statistic.zones" defaultMessage="Total Sales" />
          }
          temperature="3"
          loading={loading}
          contentHeight={46}
        >
          
        </ChartCard>
      </Col>

      <Col {...topColResponsiveProps}>
        <ChartCard
          bordered={false}
          title={
            <FormattedMessage id="home.statistic.zones" defaultMessage="Total Sales" />
          }
          temperature="3"
          loading={loading}
          contentHeight={46}
        >
          
        </ChartCard>
      </Col>
    </Row>
  </Card>
);

export default Statistic;
