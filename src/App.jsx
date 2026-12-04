// src/App.jsx
import React from "react";
import { SkeletonTheme } from "react-loading-skeleton";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <SkeletonTheme baseColor="#e2e8f0" highlightColor="#f1f5f9">
      <AppRoutes />
    </SkeletonTheme>
  );
}