import { useState } from "react";
import { InputField } from "./Components/InputField";
import { DataTable } from "./DataTable";
import type { Column } from "./DataTable";

interface User {
  name: string;
  email: string;
  password: string;
}

export default function App() {
  const [users, setUsers] = useState<User[]>([
    { name: "John Doe", email: "john@example.com", password: "123456" },
    { name: "Jane Smith", email: "jane@example.com", password: "abcdef" },
  ]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const columns: Column<User>[] = [
    { key: "name", title: "Name", dataIndex: "name", sortable: true },
    { key: "email", title: "Email", dataIndex: "email", sortable: true },
    { key: "password", title: "Password", dataIndex: "password" },
  ];

  const handleAddUser = () => {
    if (!name || !email || !password) return;
    setUsers([...users, { name, email, password }]);
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50 dark:bg-gray-900 px-2 md:px-6">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-gray-100">
        InputField
      </h1>

      {/* Input Fields */}
      <div className="flex flex-col gap-4 w-full max-w-sm mb-6">
        <InputField
          label="Name"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          size="md"
          variant="outlined"
        />
        <InputField
          label="Email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          size="md"
          variant="outlined"
        />
        <InputField
          label="Password"
          placeholder="Enter password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          size="md"
          variant="outlined"
          clearable
        />

        {/* Add User Button */}
        <div className="flex justify-center">
          <button
            onClick={handleAddUser}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded max-w-xs  transition-all duration-300"
          >
            Add User
          </button>
        </div>
      </div>

      {/* Table Heading */}
      <h2 className="text-2xl font-semibold mb-4  max-w-4xl text-center text-gray-800 dark:text-gray-200">
        DataTable
      </h2>

      {/* DataTable */}
      <div className=" w-full max-w-4xl mx-auto">
        <DataTable
          data={users}
          columns={columns}
          selectable
          className="mb-6"
        />
      </div>
    </div>
  );
}
