import React from 'react';
import { messageManager } from './manager';
import { MessageType, MessageConfig } from './types';

export const Message = {
  info: (c: string | MessageConfig) => messageManager.add('info', c),
  success: (c: string | MessageConfig) => messageManager.add('success', c),
  warning: (c: string | MessageConfig) => messageManager.add('warning', c),
  error: (c: string | MessageConfig) => messageManager.add('error', c),
  loading: (c: string | MessageConfig) => messageManager.add('loading', c),
  open: (c: string | MessageConfig) => messageManager.add('info', c),
  clear: () => messageManager.clear(),
};