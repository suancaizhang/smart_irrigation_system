import React from 'react';
import { Modal } from 'antd';
import FormBasicForm from '@/components/FormBasicForm/index';

type CreateFormProps = {
  modalVisible: boolean;
  formTitle: string;
  formType: string;
  onCancel: () => void;
};

const CreateForm: React.FC<CreateFormProps> = (props) => {
  const { modalVisible, onCancel } = props;

  return (
    <Modal
      width="1000"
      centered
      destroyOnClose
      title={props.formTitle}
      visible={modalVisible}
      onCancel={() => onCancel()}
      footer={null}
    >
      {/* {props.children} */}
      <FormBasicForm
        formType={props.formType}
      />
    </Modal>
  );
};

export default CreateForm;
