import React from "react";
import { Modal } from "@arco-design/web-react";

interface DialogProps {
  visible: boolean;
  onOk: () => void;
  children: React.ReactNode;
  props?: any; // 添加props属性
}
const App = ({ visible, onOk, children, ...props }: DialogProps) => {
  return (
    <div>
      <Modal {...props} visible={visible} onOk={onOk}>
        {children}
      </Modal>
    </div>
  );
};

export default App;
