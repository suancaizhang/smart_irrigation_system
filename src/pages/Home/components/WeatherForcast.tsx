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
  style: { marginBottom: 24 },
};

const { Meta } = Card;

const WeatherForcast = ({ loading, visitData }: { loading: boolean; visitData: VisitDataType[] }) => (
  <Card
    title="Weather forcast"
    style={{
      marginBottom: 24,
      background: '#fff'
    }}
    className={styles.weatherWrap}
  >
      <ChartCard
            bordered={true}
            title={
              <FormattedMessage id="home.mon" defaultMessage="Monday" />
            }
            loading={loading}
            temperature="30℃"
            detailDes="Cloudy"
            contentHeight={46}
          >
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.rainfall" defaultMessage="rainfall" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.pressure" defaultMessage="pressure" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend>
              <FormattedMessage id="home.wind.speed" defaultMessage="wind speed" />
              <span className={styles.trendText}>16km/h</span>
            </Trend>
        </ChartCard>

      <ChartCard
            bordered={true}
            title={
              <FormattedMessage id="home.tue" defaultMessage="Monday" />
            }
            loading={loading}
            temperature="30℃"
            detailDes="Cloudy"
            contentHeight={46}
            style={{ margin: '10px 0' }}
          >
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.rainfall" defaultMessage="rainfall" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.pressure" defaultMessage="pressure" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend>
              <FormattedMessage id="home.wind.speed" defaultMessage="wind speed" />
              <span className={styles.trendText}>16km/h</span>
            </Trend>
        </ChartCard>

      <ChartCard
            bordered={true}
            title={
              <FormattedMessage id="home.wed" defaultMessage="Monday" />
            }
            loading={loading}
            temperature="30℃"
            detailDes="Cloudy"
            contentHeight={46}
          >
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.rainfall" defaultMessage="rainfall" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.pressure" defaultMessage="pressure" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend>
              <FormattedMessage id="home.wind.speed" defaultMessage="wind speed" />
              <span className={styles.trendText}>16km/h</span>
            </Trend>
        </ChartCard>

      {/* <ChartCard
            bordered={true}
            title={
              <FormattedMessage id="home.thu" defaultMessage="Monday" />
            }
            loading={loading}
            temperature="30℃"
            detailDes="Cloudy"
            contentHeight={46}
          >
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.rainfall" defaultMessage="rainfall" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.pressure" defaultMessage="pressure" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend>
              <FormattedMessage id="home.wind.speed" defaultMessage="wind speed" />
              <span className={styles.trendText}>16km/h</span>
            </Trend>
        </ChartCard>

      <ChartCard
            bordered={true}
            title={
              <FormattedMessage id="home.fri" defaultMessage="Monday" />
            }
            loading={loading}
            temperature="30℃"
            detailDes="Cloudy"
            contentHeight={46}
          >
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.rainfall" defaultMessage="rainfall" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.pressure" defaultMessage="pressure" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend>
              <FormattedMessage id="home.wind.speed" defaultMessage="wind speed" />
              <span className={styles.trendText}>16km/h</span>
            </Trend>
        </ChartCard>

      <ChartCard
            bordered={true}
            title={
              <FormattedMessage id="home.sat" defaultMessage="Monday" />
            }
            loading={loading}
            temperature="30℃"
            detailDes="Cloudy"
            contentHeight={46}
          >
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.rainfall" defaultMessage="rainfall" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.pressure" defaultMessage="pressure" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend>
              <FormattedMessage id="home.wind.speed" defaultMessage="wind speed" />
              <span className={styles.trendText}>16km/h</span>
            </Trend>
        </ChartCard>

      <ChartCard
            bordered={true}
            title={
              <FormattedMessage id="home.sun" defaultMessage="Sunday" />
            }
            loading={loading}
            temperature="30℃"
            detailDes="Cloudy"
            contentHeight={46}
          >
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.rainfall" defaultMessage="rainfall" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend style={{ marginRight: 16 }}>
              <FormattedMessage id="home.pressure" defaultMessage="pressure" />
              <span className={styles.trendText}>88%</span>
            </Trend>
            <Trend>
              <FormattedMessage id="home.wind.speed" defaultMessage="wind speed" />
              <span className={styles.trendText}>16km/h</span>
            </Trend>
        </ChartCard>     */}
  </Card>
);

export default WeatherForcast;
