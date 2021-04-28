import { InfoCircleOutlined } from '@ant-design/icons';
import { Button, Card, DatePicker, Input, Form, InputNumber, Radio, Select, Tooltip, TreeSelect } from 'antd';
import type { Dispatch } from 'umi';
import { connect, FormattedMessage, formatMessage } from 'umi';
import type { FC } from 'react';
import React from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import styles from './style.less';

const FormItem = Form.Item;
const { Option } = Select;
const { RangePicker } = DatePicker;
const { TextArea } = Input;

type PAGE_NAME_UPPER_CAMEL_CASEProps = {
  submitting: boolean;
  dispatch: Dispatch;
  formType: string;
};

const PAGE_NAME_UPPER_CAMEL_CASE: FC<PAGE_NAME_UPPER_CAMEL_CASEProps> = (props) => {
  const { submitting } = props;
  const [form] = Form.useForm();
  const { TreeNode } = TreeSelect;
  const [groupValue, setGroupValue] = React.useState(undefined);
  const [showPublicUsers, setShowPublicUsers] = React.useState(false);
  const formItemLayout = {
    labelCol: {
      xs: { span: 24 },
      sm: { span: 7 },
    },
    wrapperCol: {
      xs: { span: 24 },
      sm: { span: 12 },
      md: { span: 10 },
    },
  };

  const submitFormLayout = {
    wrapperCol: {
      xs: { span: 24, offset: 0 },
      sm: { span: 10, offset: 7 },
    },
  };

  const onChangeGroup = () => {
    setGroupValue(groupValue);
  }

  const onFinish = (values: Record<string, any>) => {
    const { dispatch } = props;
    dispatch({
      type: 'BLOCK_NAME_CAMEL_CASE/submitRegularForm',
      payload: values,
    });
  };

  const onFinishFailed = (errorInfo: any) => {
    // eslint-disable-next-line no-console
    console.log('Failed:', errorInfo);
  };

  const onValuesChange = (changedValues: Record<string, any>) => {
    const { publicType } = changedValues;
    if (publicType) setShowPublicUsers(publicType === '2');
  };

  return (
    <PageContainer 
      header={{
        title: false,
        breadcrumb: undefined
      }}
      style={{
        width: '800px'
      }}
    >
      <Card bordered={false}>
        <Form
          hideRequiredMark
          style={{ marginTop: 8 }}
          form={form}
          name="basic"
          initialValues={{ public: '1' }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          onValuesChange={onValuesChange}
        >
          {
            props.formType === 'admin' &&
            <>
              <FormItem
                {...formItemLayout}
                label={<FormattedMessage id="BLOCK_NAME.form.business" />}
                name="business"
                rules={[
                  {
                    required: true,
                    message: formatMessage({ id: 'BLOCK_NAME.form.business.required' }),
                  },
                ]}
              >
                <Input placeholder={formatMessage({ id: 'BLOCK_NAME.form.business.placeholder' })} />
              </FormItem>

              <FormItem
                {...formItemLayout}
                label={<FormattedMessage id="BLOCK_NAME.form.group" />}
                name="group"
                rules={[
                  {
                    required: true,
                    message: formatMessage({ id: 'BLOCK_NAME.form.group.required' }),
                  },
                ]}
              >
                <TreeSelect
                  showSearch
                  style={{ width: '100%' }}
                  value={groupValue}
                  dropdownStyle={{ maxHeight: 400, overflow: 'auto' }}
                  placeholder="Please select"
                  allowClear
                  treeDefaultExpandAll
                  onChange={onChangeGroup}
                >
                  <TreeNode value="parent 1" title="parent 1">
                    <TreeNode value="parent 1-0" title="parent 1-0">
                      <TreeNode value="leaf1" title="leaf1" />
                      <TreeNode value="leaf2" title="leaf2" />
                    </TreeNode>
                    <TreeNode value="parent 1-1" title="parent 1-1">
                      <TreeNode value="leaf3" title={<b style={{ color: '#08c' }}>leaf3</b>} />
                    </TreeNode>
                  </TreeNode>
                </TreeSelect>
              </FormItem>

              <FormItem
                {...formItemLayout}
                label={<FormattedMessage id="BLOCK_NAME.form.name" />}
                name="name"
                rules={[
                  {
                    required: true,
                    message: formatMessage({ id: 'BLOCK_NAME.form.name.required' }),
                  },
                ]}
              >
                <Input placeholder={formatMessage({ id: 'BLOCK_NAME.form.name.placeholder' })} />
              </FormItem>

              <FormItem
                {...formItemLayout}
                label={<FormattedMessage id="BLOCK_NAME.form.email" />}
                name="email"
                rules={[
                  {
                    required: true,
                    message: formatMessage({ id: 'BLOCK_NAME.form.email.required' }),
                  },
                ]}
              >
                <Input placeholder={formatMessage({ id: 'BLOCK_NAME.form.email.placeholder' })} />
              </FormItem>

              <FormItem
                {...formItemLayout}
                label={<FormattedMessage id="BLOCK_NAME.form.mobile" />}
                name="mobile"
                rules={[
                  {
                    required: true,
                    message: formatMessage({ id: 'BLOCK_NAME.form.mobile.required' }),
                  },
                ]}
              >
                <Input placeholder={formatMessage({ id: 'BLOCK_NAME.form.mobile.placeholder' })} />
              </FormItem>

              <FormItem
                {...formItemLayout}
                label={<FormattedMessage id="BLOCK_NAME.form.maxUser" />}
                name="maxUser"
                rules={[
                  {
                    required: true,
                    message: formatMessage({ id: 'BLOCK_NAME.form.maxUser.required' }),
                  },
                ]}
              >
                <Input placeholder={formatMessage({ id: 'BLOCK_NAME.form.maxUser.placeholder' })} type='number' />
              </FormItem>

              <FormItem {...submitFormLayout} style={{ marginTop: 32 }}>
                <Button type="primary" htmlType="submit" loading={submitting}>
                  <FormattedMessage id="BLOCK_NAME.form.submit" />
                </Button>
                <Button style={{ marginLeft: 8 }} onClick={() => {
                  form!.resetFields();
                }}>
                  <FormattedMessage id="BLOCK_NAME.form.reset" />
                </Button>
              </FormItem>
            </>
          }
          {/* <FormItem
            {...formItemLayout}
            label={<FormattedMessage id="BLOCK_NAME.title.label" />}
            name="title"
            rules={[
              {
                required: true,
                message: formatMessage({ id: 'BLOCK_NAME.title.required' }),
              },
            ]}
          >
            <Input placeholder={formatMessage({ id: 'BLOCK_NAME.title.placeholder' })} />
          </FormItem>
          <FormItem
            {...formItemLayout}
            label={<FormattedMessage id="BLOCK_NAME.date.label" />}
            name="date"
            rules={[
              {
                required: true,
                message: formatMessage({ id: 'BLOCK_NAME.date.required' }),
              },
            ]}
          >
            <RangePicker
              style={{ width: '100%' }}
              placeholder={[
                formatMessage({ id: 'BLOCK_NAME.placeholder.start' }),
                formatMessage({ id: 'BLOCK_NAME.placeholder.end' }),
              ]}
            />
          </FormItem>
          <FormItem
            {...formItemLayout}
            label={<FormattedMessage id="BLOCK_NAME.goal.label" />}
            name="goal"
            rules={[
              {
                required: true,
                message: formatMessage({ id: 'BLOCK_NAME.goal.required' }),
              },
            ]}
          >
            <TextArea
              style={{ minHeight: 32 }}
              placeholder={formatMessage({ id: 'BLOCK_NAME.goal.placeholder' })}
              rows={4}
            />
          </FormItem>
          <FormItem
            {...formItemLayout}
            label={<FormattedMessage id="BLOCK_NAME.standard.label" />}
            name="standard"
            rules={[
              {
                required: true,
                message: formatMessage({ id: 'BLOCK_NAME.standard.required' }),
              },
            ]}
          >
            <TextArea
              style={{ minHeight: 32 }}
              placeholder={formatMessage({ id: 'BLOCK_NAME.standard.placeholder' })}
              rows={4}
            />
          </FormItem>
          <FormItem
            {...formItemLayout}
            label={
              <span>
                <FormattedMessage id="BLOCK_NAME.client.label" />
                <em className={styles.optional}>
                  <FormattedMessage id="BLOCK_NAME.form.optional" />
                  <Tooltip title={<FormattedMessage id="BLOCK_NAME.label.tooltip" />}>
                    <InfoCircleOutlined style={{ marginRight: 4 }} />
                  </Tooltip>
                </em>
              </span>
            }
            name="client"
          >
            <Input placeholder={formatMessage({ id: 'BLOCK_NAME.client.placeholder' })} />
          </FormItem>
          <FormItem
            {...formItemLayout}
            label={
              <span>
                <FormattedMessage id="BLOCK_NAME.invites.label" />
                <em className={styles.optional}>
                  <FormattedMessage id="BLOCK_NAME.form.optional" />
                </em>
              </span>
            }
            name="invites"
          >
            <Input placeholder={formatMessage({ id: 'BLOCK_NAME.invites.placeholder' })} />
          </FormItem>
          <FormItem
            {...formItemLayout}
            label={
              <span>
                <FormattedMessage id="BLOCK_NAME.weight.label" />
                <em className={styles.optional}>
                  <FormattedMessage id="BLOCK_NAME.form.optional" />
                </em>
              </span>
            }
            name="weight"
          >
            <InputNumber
              placeholder={formatMessage({ id: 'BLOCK_NAME.weight.placeholder' })}
              min={0}
              max={100}
            />
            <span className="ant-form-text">%</span>
          </FormItem>
          <FormItem
            {...formItemLayout}
            label={<FormattedMessage id="BLOCK_NAME.public.label" />}
            // help={<FormattedMessage id="BLOCK_NAME.label.help" />}
            name="publicType"
          >
            <div>
              <Radio.Group>
                <Radio value="1">
                  <FormattedMessage id="BLOCK_NAME.radio.public" />
                </Radio>
                <Radio value="2">
                  <FormattedMessage id="BLOCK_NAME.radio.partially-public" />
                </Radio>
                <Radio value="3">
                  <FormattedMessage id="BLOCK_NAME.radio.private" />
                </Radio>
              </Radio.Group>
              <FormItem style={{ marginBottom: 0 }} name="publicUsers">
                <Select
                  mode="multiple"
                  placeholder={formatMessage({ id: 'BLOCK_NAME.publicUsers.placeholder' })}
                  style={{
                    margin: '8px 0',
                    display: showPublicUsers ? 'block' : 'none',
                  }}
                >
                  <Option value="1">
                    <FormattedMessage id="BLOCK_NAME.option.A" />
                  </Option>
                  <Option value="2">
                    <FormattedMessage id="BLOCK_NAME.option.B" />
                  </Option>
                  <Option value="3">
                    <FormattedMessage id="BLOCK_NAME.option.C" />
                  </Option>
                </Select>
              </FormItem>
            </div>
          </FormItem>
          <FormItem {...submitFormLayout} style={{ marginTop: 32 }}>
            <Button type="primary" htmlType="submit" loading={submitting}>
              <FormattedMessage id="BLOCK_NAME.form.submit" />
            </Button>
            <Button style={{ marginLeft: 8 }} onClick={() => {
              form!.resetFields();
            }}>
              <FormattedMessage id="BLOCK_NAME.form.cancel" />
            </Button>
          </FormItem> */}
        </Form>
      </Card>
    </PageContainer>
  );
};

export default connect(({ loading }: { loading: { effects: Record<string, boolean> } }) => ({
  submitting: loading.effects['BLOCK_NAME_CAMEL_CASE/submitRegularForm'],
}))(PAGE_NAME_UPPER_CAMEL_CASE);
