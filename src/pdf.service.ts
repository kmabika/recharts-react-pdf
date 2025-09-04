import React from "react";
import ReactPDF from "@react-pdf/renderer";
import { ReportLayout } from "./templates/ReportLayout";

const renderReact = async (component: React.ComponentType<any>) => {
  const rootElemComponent = React.createElement(component);
  return await ReactPDF.renderToStream(rootElemComponent);
};

export const createPdf = async (): Promise<Buffer> => {
  try {
    const pdfStream = await renderReact(ReportLayout);
    const chunks: Uint8Array[] = [];

    return new Promise<Buffer>((resolve, reject) => {
      pdfStream.on("data", (chunk: Uint8Array) => {
        chunks.push(chunk);
      });
      pdfStream.on("end", () => {
        const pdfBuffer = Buffer.concat(chunks);
        resolve(pdfBuffer);
      });
      pdfStream.on("error", (err) => reject(err));
    });
  } catch (e) {
    console.error(`Error occurred while rendering PDF: "${e}"`);
    throw e;
  }
};
