import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { InputField } from "../InputField";
import  { useState } from "react";

describe("InputField", () => {
  it("renders label and placeholder", () => {
    render(<InputField label="Email" placeholder="name@company.com" />);
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("name@company.com")).toBeInTheDocument();
  });

  it("shows error message when invalid", () => {
    render(<InputField label="Email" invalid errorMessage="Invalid email" />);
    expect(screen.getByText("Invalid email")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
  });

  it("clears value with clear button", () => {
    const Wrapper = () => {
      const [val, setVal] = useState("hello");
      return <InputField label="Name" value={val} onChange={(e) => setVal(e.target.value)}  />;
    };
    render(<Wrapper />);
    fireEvent.click(screen.getByRole("button", { name: /clear input/i }));
    expect(screen.getByLabelText("Name")).toHaveValue("");
  });
});
