import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Toast } from './Toast';

const meta: Meta<typeof Toast> = {
  title: 'Feedback/Toast',
  component: Toast,
};

export default meta;

type Story = StoryObj<typeof Toast>;

export const Success: Story = {
  render: () => {
    const [show, setShow] = useState(true);
    return (
      <>
        {show && (
          <Toast
            message='Operation successful!'
            type='success'
            onClose={() => setShow(false)}
          />
        )}
        {!show && <button onClick={() => setShow(true)}>Show Toast</button>}
      </>
    );
  },
};

export const Error: Story = {
  render: () => {
    const [show, setShow] = useState(true);
    return (
      <>
        {show && (
          <Toast
            message='Something went wrong.'
            type='error'
            duration={5000}
            closable
            onClose={() => setShow(false)}
          />
        )}
        {!show && <button onClick={() => setShow(true)}>Show Toast</button>}
      </>
    );
  },
};

export const Info: Story = {
  render: () => {
    const [show, setShow] = useState(true);
    return (
      <>
        {show && <Toast message='This is an info message.' type='info' />}
        {!show && <button onClick={() => setShow(true)}>Show Toast</button>}
      </>
    );
  },
};
