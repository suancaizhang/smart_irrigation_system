import React from 'react';
import { Modal } from 'antd';
import FormBasicForm from '@/components/FormBasicForm/index';

type CreateFormProps = {
  modalVisible: boolean;
  onCancel: () => void;
};

const CreateForm: React.FC<CreateFormProps> = (props) => {
  const { modalVisible, onCancel } = props;

  return (
    <Modal
      width="1000"
      centered
      destroyOnClose
      title="Add Hardware"
      visible={modalVisible}
      onCancel={() => onCancel()}
      footer={null}
    >
      {/* {props.children} */}
      <FormBasicForm />
    </Modal>
  );
};

export default CreateForm;
