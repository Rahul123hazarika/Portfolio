import ProjectLayout from "@/components/ProjectLayout";

export default function HivAids() {
  return (
    <ProjectLayout
      title="HIV/AIDS Prediction System"
      description="Machine Learning based healthcare system to predict HIV risk, treatment success, and patient adherence."
      imageSrc="/projects/hiv.jpg"
      imageAlt="HIV/AIDS Prediction System"
      techStack={["Python", "Machine Learning", "Healthcare Analytics", "Classification Algorithms"]}
      features={[
        "High-risk patient classification",
        "Medication adherence prediction",
        "Treatment success probability scoring",
        "Clinical decision support system",
        "Privacy-focused data handling"
      ]}
      longDescription="The HIV/AIDS Prediction System is a critical healthcare tool designed to assist medical professionals in early intervention and treatment planning. By leveraging machine learning algorithms on patient data, the system identifies individuals at high risk and predicts the likelihood of treatment adherence. This proactive approach aims to improve patient outcomes and optimize resource allocation in healthcare facilities."
    />
  );
}
