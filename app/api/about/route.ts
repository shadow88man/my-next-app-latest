import { NextResponse } from "next/server";
export const GET = async () => {
  const item = {
    id: 1,
    name: "John Brown",
    age: 32,
    address: "New York No. 1 Lake Park",
    operation: 1,
  };
  const res = [];
  for (let i = 0; i < Math.ceil(Math.random() * 10 + 5); i++) {
    const element = {
      ...item,
      id: i + 1,
      age: Math.ceil(Math.random() * 10 + 20),
      address: `New York No. ${i + 1} Lake Park`,
      operation: i + 1,
    };
    res.push(element);
  }
  return NextResponse.json(res);
};
