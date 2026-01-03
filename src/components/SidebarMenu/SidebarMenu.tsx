import { useState } from 'react';
import styles from './SidebarMenu.module.css';
import type { SidebarMenuProps, MenuItem } from './SidebarMenu.types';

interface MenuItemProps {
  item: MenuItem;
}

const SubMenu: React.FC<MenuItemProps> = ({ item }) => {
  const [open, setOpen] = useState(false);

  const hasChildren = !!item.children?.length;

  return (
    <div className={styles.menuItem}>
      <div className={styles.label} onClick={() => hasChildren && setOpen(!open)}>
        {item.label} {hasChildren && <span>{open ? '▾' : '▸'}</span>}
      </div>
      {hasChildren && open && (
        <div className={styles.subMenu}>
          {item.children!.map((child, idx) => (
            <SubMenu key={idx} item={child} />
          ))}
        </div>
      )}
    </div>
  );
};

export const SidebarMenu: React.FC<SidebarMenuProps> = ({ items, isOpen, onClose }) => {
  const [isClosing, setIsClosing] = useState(false);

  if (!isOpen && !isClosing) return null;

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 400);
  };

  return (
    <>
      <div
        className={`${styles.backdrop} ${isClosing ? styles.closing : ''}`}
        onClick={handleClose}
      />
      <div className={`${styles.sidebar} ${isClosing ? styles.closing : ''}`}>
        {items.map((item, idx) => (
          <SubMenu key={idx} item={item} />
        ))}
      </div>
    </>
  );
};
