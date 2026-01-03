import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SidebarMenu } from './SidebarMenu';
import type { MenuItem } from './SidebarMenu.types';

const meta: Meta<typeof SidebarMenu> = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
};

export default meta;

type Story = StoryObj<typeof SidebarMenu>;

const items1Level: MenuItem[] = [
  { label: 'Dashboard' },
  { label: 'Profile' },
  { label: 'Settings' },
];

const items2Level: MenuItem[] = [
  { label: 'Dashboard' },
  { label: 'Profile', children: [{ label: 'Edit' }, { label: 'Privacy' }] },
  { label: 'Settings', children: [{ label: 'Account' }, { label: 'Security' }] },
];

export const OneLevel: Story = {
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <>
        <button onClick={() => setOpen(true)}>Open Sidebar</button>
        <SidebarMenu items={items1Level} isOpen={open} onClose={() => setOpen(false)} />
      </>
    );
  },
};

export const TwoLevel: Story = {
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <>
        <button onClick={() => setOpen(true)}>Open Sidebar</button>
        <SidebarMenu items={items2Level} isOpen={open} onClose={() => setOpen(false)} />
      </>
    );
  },
};
