import { useState } from "react";
import { Document, Page } from "react-pdf";
import pdf from "./sample.pdf";
function PdfComp(props) {
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState<number>(1);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
    setNumPages(numPages);
  }

  return (
    <div className="pdf-div">
      <p>
        Page {pageNumber} of {numPages}
      </p>
      <Document
        file={
          "https://yazfblhnovanrbxelnmb.supabase.co/storage/v1/object/public/pdf/pdf_files/1039Harvish-Starchik-Invoice%20Details_310322020.pdf"
        }
        onLoadSuccess={onDocumentLoadSuccess}
      >
        {Array.apply(null, Array(numPages))
          .map((x, i) => i + 1)
          .map((page) => {
            return (
              <Page
                pageNumber={page}
                renderTextLayer={false}
                renderAnnotationLayer={false}
              />
            );
          })}
      </Document>
    </div>
  );
}
export default PdfComp;
