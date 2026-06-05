// app/projects/project-pages/DemandForecasting.tsx
import ProjectLayout from "@/components/ProjectLayout";

export default function DemandForecasting() {
  return (
    <ProjectLayout
      title="Demand Forecasting System"
      description="AI-based dashboard using Flask and Machine Learning for accurate business predictions."
      imageSrc="/projects/analyzing-business-chart.jpg"
      imageAlt="Demand Forecasting Dashboard"
      techStack={["Flask", "Python", "Machine Learning", "Pandas", "Scikit-learn"]}
      features={[
        "Time-series forecasting with high accuracy",
        "Category-wise sales predictions",
        "Interactive dashboard for data visualization",
        "Automated data processing pipeline",
        "Exportable reports and analytics"
      ]}
      longDescription="This project involves the development of an advanced Demand Forecasting System designed to help businesses predict future sales trends with high accuracy. Built using Flask for the backend and a suite of Machine Learning libraries including Scikit-learn and Pandas, this system analyzes historical data to forecast demand. It features a user-friendly dashboard that allows stakeholders to visualize trends, drill down into specific categories, and make informed inventory decisions."
    // Add Links if available, e.g.:
    // repoLink="https://github.com/yourusername/demand-forecasting"
    />
  );
}
