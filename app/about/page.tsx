"use client";
import { useEffect, useState } from "react";
import {
  Button,
  Modal,
  Form,
  Table,
  Input,
  TableColumnProps,
  Popconfirm,
} from "@arco-design/web-react";
interface TableItemProps {
  name: string;
  age: number;
  address: string;
  operation: React.ReactNode;
  [key: string]: any;
}
function page() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<TableItemProps[]>([]);
  useEffect(() => {
    fetch("/api/about")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);
  const [form] = Form.useForm();
  const columns: TableColumnProps[] = [
    {
      title: "序号",
      dataIndex: "index",
      render: (text, record, index) => index + 1,
    },
    {
      title: "姓名",
      dataIndex: "name",
    },
    {
      title: "年龄",
      dataIndex: "age",
    },
    {
      title: "地址",
      dataIndex: "address",
    },
    {
      title: "选项",
      dataIndex: "operation",
    },
    {
      title: "操作",
      dataIndex: "action",
      render: (text, record) => (
        <>
          <Button type="primary" onClick={() => handleEdit(record)}>
            Edit
          </Button>
          <Popconfirm
            focusLock
            title="Confirm"
            content="Are you sure you want to delete?"
            onOk={() => {
              handleDelete(record);
            }}
          >
            <Button>Delete</Button>
          </Popconfirm>
        </>
      ),
    },
  ];
  const handleAdd = () => {
    setOpen(true);
    form.resetFields();
  };
  const handleEdit = (r: TableItemProps) => {
    form.setFieldsValue({ ...r });
    setOpen(true);
  };
  const handleSave = () => {
    form.validate().then((res) => {
      const id = data.find((item) => item.id === res.id);
      if (id) {
        const arr = data.map((item) => {
          if (item.id === res.id) return { ...res };
          return item;
        });
        setData(arr);
      } else {
        setData([...data, { ...res, id: data.length + 1 }]);
      }
      setOpen(false);
    });
  };
  const handleDelete = (r: TableItemProps) => {
    const arr = data.filter((item) => item.id !== r.id);
    setData(arr);
  };
  return (
    <div>
      <Button type="primary" onClick={handleAdd}>
        新增预约
      </Button>
      <Table columns={columns} data={data} rowKey="id" />
      <Modal
        visible={open}
        title={<div>新增预约</div>}
        onOk={handleSave}
        autoFocus={false}
        onCancel={() => setOpen(false)}
      >
        <Form form={form} autoComplete="off" initialValues={{}}>
          <Form.Item label="id" field="id" disabled>
            <Input placeholder="请输入" />
          </Form.Item>
          <Form.Item label="姓名" field="name">
            <Input placeholder="请输入" />
          </Form.Item>
          <Form.Item label="年龄" field="age">
            <Input placeholder="请输入" />
          </Form.Item>
          <Form.Item label="地址" field="address">
            <Input placeholder="请输入" />
          </Form.Item>
          <Form.Item label="选项" field="operation">
            <Input placeholder="请输入" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default page;
