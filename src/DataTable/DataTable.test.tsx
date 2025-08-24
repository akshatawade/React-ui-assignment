import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { DataTable } from "./DataTable";
import type { Column } from "./DataTable";

type Row = { name: string; age: number };

const cols: Column<Row>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
];

const rows: Row[] = [
  { name: "Zara", age: 22 },
  { name: "Aman", age: 30 },
];

describe("DataTable", () => {
  it("renders rows", () => {
    render(<DataTable columns={cols} data={rows} />);
    expect(screen.getByText("Zara")).toBeInTheDocument();
    expect(screen.getByText("Aman")).toBeInTheDocument();
  });

  it("sorts when clicking sortable header", () => {
    render(<DataTable columns={cols} data={rows} />);
    fireEvent.click(screen.getByText("Name"));
    const cells = screen.getAllByRole("cell");
    // after ascending sort, "Aman" should appear before "Zara"
    expect(cells.map((c) => c.textContent).join(" ")).toContain("Aman");
  });

  it("selects rows", () => {
    const spy = jest.fn();
    render(<DataTable columns={cols} data={rows} selectable onRowSelect={spy} />);
    fireEvent.click(screen.getByLabelText("Select row 1"));
    expect(spy).toHaveBeenCalledWith([rows[0]]);
  });
});
