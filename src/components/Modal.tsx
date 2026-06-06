import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import './Modal.module.scss';

export interface ModalProps {
  visible?: boolean;
  title?: React.ReactNode;
  content?: React.ReactNode;
  onOk?: () => void | Promise<void>;
  onCancel?: () => void;
  okText?: string;
  cancelText?: string;
}

export const Modal: React.FC<ModalProps> = ({ visible, title, content, onOk, onCancel, okText = '确定', cancelText = '取消' }) => {
  const [show, setShow] = useState(visible);

  useEffect(() => setShow(visible), [visible]);

  if (!show) return null;

  return ReactDOM.createPortal(
    <div className="modal-mask">
      <div className="modal-wrapper">
        {title && <div className="modal-header">{title}</div>}
        <div className="modal-content">{content}</div>
        <div className="modal-footer">
          <button onClick={() => { onCancel?.(); setShow(false); }}>{cancelText}</button>
          <button onClick={() => { onOk?.(); setShow(false); }}>{okText}</button>
        </div>
      </div>
    </div>,
    document.body
  );
};

Modal.confirm = (props: ModalProps) => {
  const div = document.createElement('div');
  document.body.appendChild(div);
  const close = () => ReactDOM.unmountComponentAtNode(div) && div.remove();
  ReactDOM.render(<Modal {...props} visible onCancel={close} onOk={() => { props.onOk?.(); close(); }} />, div);
};

export default Modal;