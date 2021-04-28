import { PlusOutlined } from '@ant-design/icons';
import { Button, Divider, message, Input, Drawer, Popconfirm } from 'antd';
import React, { useState, useRef, useEffect } from 'react';
import { PageContainer, FooterToolbar } from '@ant-design/pro-layout';
import type { ProTableProps, ProColumns, ActionType } from '@ant-design/pro-table';
import ProTable from '@ant-design/pro-table';
import ProDescriptions from '@ant-design/pro-descriptions';
import CreateForm from './components/CreateForm';
import type { FormValueType } from './components/UpdateForm';
import UpdateForm from './components/UpdateForm';
import type { TableListItem, IProps } from './data.d';
import { queryRule, updateRule, addRule, removeRule } from './service';

/**
 * 添加节点
 *
 * @param fields
 */
const handleAdd = async (fields: TableListItem) => {
  const hide = message.loading('Adding');
  try {
    await addRule({ ...fields });
    hide();
    message.success('Add a success');
    return true;
  } catch (error) {
    hide();
    message.error('Failed to add, please try again!');
    return false;
  }
};

/**
 * 更新节点
 *
 * @param fields
 */
const handleUpdate = async (fields: FormValueType) => {
  const hide = message.loading('正在配置');
  try {
    await updateRule({
      name: fields.name,
      desc: fields.desc,
      key: fields.key,
    });
    hide();

    message.success('配置成功');
    return true;
  } catch (error) {
    hide();
    message.error('配置失败请重试！');
    return false;
  }
};

/**
 * 删除节点
 *
 * @param selectedRows
 */
const handleRemove = async (selectedRows: TableListItem[]) => {
  const hide = message.loading('Deleting');
  if (!selectedRows) return true;
  try {
    await removeRule({
      key: selectedRows.map((row) => row.key),
    });
    hide();
    message.success('Delete successful');
    return true;
  } catch (error) {
    hide();
    message.error('Delete failed, please try again');
    return false;
  }
};

const TableList: React.FC<ProTableProps<any, any> & IProps> = (props) => {
  const [createModalVisible, handleModalVisible] = useState<boolean>(false);
  const actionRef = useRef<ActionType>();
  const [selectedRowsState, setSelectedRows] = useState<TableListItem[]>([]);
  
  
  useEffect(() => {
    if (props.delItem.length === 0) {
      return;
    }
    (async function handleRemoveFunction() {
      await handleRemove(props.delItem);
      actionRef.current?.reloadAndRest?.();
    })();
  }, [props.delItem])

  return (
    <PageContainer
      header={{
        title: false,
        breadcrumb: undefined
      }}
    >
      <ProTable<TableListItem>
        // headerTitle="查询表格"
        actionRef={actionRef}
        rowKey="key"
        search={{
          labelWidth: 120,
        }}
        toolBarRender={() => [
          <Button type="primary" onClick={() => handleModalVisible(true)}>
            <PlusOutlined /> Add
          </Button>,
        ]}
        request={(params, sorter, filter) => {
          return queryRule({ ...params, sorter, filter })
        }}
        columns={props.columns}
        rowSelection={{
          onChange: (_, selectedRows) => setSelectedRows(selectedRows),
        }}
        pagination={{
          defaultPageSize: 10,
          showTotal: (total) => `Total ${total} items`,
          showQuickJumper: true
        }} 
        
      />
      
      {selectedRowsState?.length > 0 && (
        <FooterToolbar
          extra={
            <div>
              Selected <a style={{ fontWeight: 600 }}>{selectedRowsState.length}</a> items&nbsp;&nbsp;
              {/* <span>
                服务调用次数总计 {selectedRowsState.reduce((pre, item) => pre + item.callNo, 0)} 万
              </span> */}
            </div>
          }
        >
          <Button
            onClick={async () => {
              await handleRemove(selectedRowsState);
              setSelectedRows([]);
              actionRef.current?.reloadAndRest?.();
            }}
          >
            Delete
          </Button>
          {/* <Button type="primary">批量审批</Button> */}
        </FooterToolbar>
      )}
      
      {/* 新建表单 */}
      <CreateForm 
        onCancel={() => handleModalVisible(false)} 
        modalVisible={createModalVisible}
        formTitle={props.formTitle}
        formType={props.formType}
      >
        {/* <ProTable<TableListItem, TableListItem>
          onSubmit={async (value) => {
            const success = await handleAdd(value);
            if (success) {
              handleModalVisible(false);
              if (actionRef.current) {
                actionRef.current.reload();
              }
            }
          }}
          rowKey="key"
          type="form"
          columns={props.createFormColumns}
        /> */}
      </CreateForm>
      
      {/* 编辑弹框 */}
      {props.stepFormValues && Object.keys(props.stepFormValues).length ? (
        <UpdateForm
          formType={props.formType}
          onSubmit={async (value) => {
            const success = await handleUpdate(value);
            if (success) {
              props.onEidtCancel(false);
              props.onSetStepFormValues({}); 
              if (actionRef.current) {
                actionRef.current.reload();
              }
            }
          }}
          onCancel={() => {
            props.onEidtCancel(false);
            props.onSetStepFormValues({}); 
          }}
          updateModalVisible={props.updateModalVisible}
          values={props.stepFormValues}
        />
      ) : null}

      {/* 主字段列表详情抽屉     */}
      <Drawer
        width={600}
        visible={!!props.row}
        onClose={() => {
          // setRow(undefined);
          if (props.onSetRow) {
            props.onSetRow(undefined)
          }
        }}
        closable={false}
      >
        {props.row?.name && (
          <ProDescriptions<TableListItem>
            column={2}
            title={props.row?.name}
            request={async () => ({
              data: props.row || {},
            })}
            params={{
              id: props.row?.name,
            }}
            columns={props.columns}
          />
        )}
      </Drawer>

    </PageContainer>
  );
};

export default TableList;

