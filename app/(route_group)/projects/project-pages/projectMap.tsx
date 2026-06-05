// app/projects/project-pages/projectMap.ts
import { JSX } from "react";
import DemandForecasting from "./DemandForecasting";
import HivAids from "./HivAids";
import Portfolio from "./Portfolio";


export const projectPageMap: Record<string, JSX.Element> = {
  "demand-forecasting": <DemandForecasting />,
  "hiv-aids-prediction-system": <HivAids />,
  "portfolio-website": <Portfolio />,
};
