import React from 'react';

export type MessageType =
  | 'info'
  | 'success'
  | 'warning'
  | 'error'
  | 'loading';

export type MessagePosition =
  | 'top'
  | 'topLeft'
  | 'topRight'
  | 'bottom'
  | 'bottomLeft'
  | 'bottomRight';

export interface MessageConfig {
  content?: React.ReactNode;
  duration?: number;
  key?: string;
  className?: string;
  style?: React.CSSProperties;
  onClose?: () => void;

  /** promise support */
  promise?: boolean;
}

export interface MessageInstance {
  id: string;
  type: MessageType;
  position: MessagePosition;
  config: MessageConfig;
}


import React from 'react';
import { createRoot } from 'react-dom/client';
import MessageContainer from './MessagePortal';
import { MessageInstance, MessageType, MessageConfig } from './types';

class MessageManager {
  private root: any;
  private container: HTMLDivElement;
  private shadowRoot?: ShadowRoot;

  // position -> queue
  private queues: Record<string, MessageInstance[]> = {};

  private rafPending = false;

  constructor() {
    this.init();
  }

  private init() {
    if (typeof window === 'undefined') return;

    this.container = document.createElement('div');

    // 🌑 Shadow DOM（隔离样式）
    this.shadowRoot = this.container.attachShadow?.({ mode: 'open' });

    const mountNode = this.shadowRoot || this.container;

    document.body.appendChild(this.container);
    this.root = createRoot(mountNode as HTMLElement);
  }

  private scheduleRender() {
    if (this.rafPending) return;

    this.rafPending = true;

    requestAnimationFrame(() => {
      this.rafPending = false;
      this.render();
    });
  }

  private render() {
    this.root.render(
      <MessageContainer queues={this.queues} />
    );
  }

  add(type: MessageType, config: MessageConfig & any) {
    const id = config.key || `${Date.now()}_${Math.random()}`;

    const position = config.position || 'topRight';

    const instance: MessageInstance = {
      id,
      type,
      position,
      config,
    };

    if (!this.queues[position]) {
      this.queues[position] = [];
    }

    // 🔥 消息合并策略
    const exist = this.queues[position].find(
      i => i.config.content === config.content && i.type === type
    );

    if (exist) {
      (exist.config as any).count = ((exist.config as any).count || 1) + 1;
      this.scheduleRender();
      return this.createPromise(exist.id);
    }

    this.queues[position].push(instance);

    this.scheduleRender();

    return this.createPromise(id);
  }

  remove(id: string) {
    Object.keys(this.queues).forEach(pos => {
      this.queues[pos] = this.queues[pos].filter(i => i.id !== id);
    });

    this.scheduleRender();
  }

  clear() {
    this.queues = {};
    this.scheduleRender();
  }

  // 🔥 Promise API
  private createPromise(id: string) {
    let resolve: any;
    let reject: any;

    const p = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });

    (p as any).close = () => this.remove(id);
    (p as any).resolve = resolve;
    (p as any).reject = reject;

    return p;
  }
}

export const messageManager = new MessageManager();

import React, { createContext, useContext } from 'react';
import { messageManager } from './manager';

const MessageContext = createContext(null);

export const MessageProvider = ({ children }: any) => {
  return (
    <MessageContext.Provider value={messageManager}>
      {children}
    </MessageContext.Provider>
  );
};

export const useMessage = () => {
  const api = useContext(MessageContext) || messageManager;

  return {
    success: (c: any) => api.add('success', c),
    error: (c: any) => api.add('error', c),
    info: (c: any) => api.add('info', c),
    warning: (c: any) => api.add('warning', c),
    loading: (c: any) => api.add('loading', c),
    open: (c: any) => api.add('info', c),
    clear: () => api.clear(),
  };
};

import React from 'react';
import MessageItem from './MessageItem';

const positions = {
  top: 'top',
  topLeft: 'topLeft',
  topRight: 'topRight',
  bottom: 'bottom',
  bottomLeft: 'bottomLeft',
  bottomRight: 'bottomRight',
};

export default function MessageContainer({ queues }: any) {
  return (
    <>
      {Object.keys(queues).map(pos => (
        <div key={pos} className={`msg-wrapper ${pos}`}>
          {queues[pos].map((item: any) => (
            <MessageItem key={item.id} {...item} />
          ))}
        </div>
      ))}
    </>
  );
}



import React, { useEffect, useState, useRef } from 'react';

export default function MessageItem({ id, type, config }: any) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => {
      setVisible(true);
    });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, config.duration || 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => setVisible(false);

  return (
    <div
      ref={ref}
      className={`msg-item ${type} ${visible ? 'enter' : 'leave'}`}
      onTransitionEnd={() => {
        if (!visible) {
          (window as any).messageManager?.remove?.(id);
        }
      }}
    >
      {config.content}

      {config.clearable && (
        <span onClick={handleClose}>×</span>
      )}

      {(config as any).count > 1 && (
        <span className="badge">{(config as any).count}</span>
      )}
    </div>
  );
}




:root {
  --msg-bg: #fff;
  --msg-color: #333;
  --msg-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

[data-theme='dark'] {
  --msg-bg: #1f1f1f;
  --msg-color: #fff;
  --msg-shadow: 0 4px 12px rgba(0,0,0,0.4);
}

.msg-item {
  background: var(--msg-bg);
  color: var(--msg-color);
  box-shadow: var(--msg-shadow);
}