import { Dropdown, Button } from "antd";
import { MenuOutlined } from "@ant-design/icons";

interface MobileNavigationProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const MobileNavigation = ({
  open,
  onOpenChange,
}: MobileNavigationProps) => {


  return (
    <Dropdown
      open={open}
      onOpenChange={onOpenChange}
      menu={{ items }}
      trigger={["click"]}
      placement="bottomRight"
    >
      <Button
        aria-label="Open navigation menu"
        aria-expanded={open}
        type="text"
        icon={<MenuOutlined className="!text-black" />}
        className="!text-xl"
      />
    </Dropdown>
  );
};
