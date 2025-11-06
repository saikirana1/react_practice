import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import SearchComponent from "./SearchComponent";
import ShowComponent from "./ShowComponent";
const pdfFile: string = "/sample2.pdf";
import React from "react";
import PdfViewer from "./PdfViewer";
import { pdfjs } from "react-pdf";
import PdfComp from "./ComPdf";
import { Home } from "lucide-react";
import HomePage from "./BackGroundText";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();
const App: React.FC = () => {
  return (
    <div>
      {/* <PdfComp pdfFile={pdfFile} /> */}
      <HomePage />
    </div>
  );
};

export default App;
