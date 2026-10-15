import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { test, expect } from "vitest";
import Homepage from "./components/homepage";

test("renders the homepage title", () => {
  render(
    <MemoryRouter>
      <Homepage />
    </MemoryRouter>
  );
  expect(screen.getByText(/Bienvenue, sur Dix-Cover!/i)).toBeInTheDocument();
});