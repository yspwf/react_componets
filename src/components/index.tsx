export { Button } from '../../button/src/Button';
export { Modal } from '../../modal/src/Modal';
export { Form, FormItem, useForm } from '../../form/src/Form';
export { Message, useMessage } from '../../message/src/useMessage';


import React from 'react';
import { Button, Modal, Form, FormItem, Message } from 'ui-lib';

export default function Demo() {
  const handleSubmit = (values: any) => {
    const msg = Message.loading('提交中...');
    setTimeout(() => {
      msg.close();
      Message.success('提交成功');
    }, 2000);
  };

  return (
    <div style={{ padding: 40 }}>
      <Button type="primary" onClick={() => Modal.confirm({ title: '确认删除?', content: '删除后不可恢复' })}>
        弹窗
      </Button>

      <Form onFinish={handleSubmit}>
        <FormItem label="用户名" name="username">
          <input />
        </FormItem>
        <Button type="primary" htmlType="submit">提交</Button>
      </Form>

      <Button onClick={() => Message.warning('警告信息')} type="warning">警告</Button>
    </div>
  );
}