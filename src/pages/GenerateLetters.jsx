import { useState } from "react";
import GeneratorLayout from "../components/generator/GeneratorLayout";
import ProgressBar from "../components/generator/ProgressBar";
import RelationshipStep from "../components/generator/RelationshipStep";
import WizardNavigation from "../components/generator/WizardNavigation";
import OccasionStep from "../components/generator/OccasionStep";
import WritingStyleStep from "../components/generator/WritingStyleStep";
import LengthStep from "../components/generator/LengthStep";
import RecipientStep from "../components/generator/RecipientStep";
import SenderStep from "../components/generator/SenderStep";
import MemoriesStep from "../components/generator/MemoriesStep";
import HeartLoader from "../components/loading/HeartLoader";
import AnimatedBackground from "../components/common/AnimatedBackground";
import { generateLetter, rememberLetter } from "../services/LetterService";
import { useNavigate } from "react-router-dom";

function GenerateLetters() {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    relationship: "",
    occasion: "",
    tone: "",
    length: "",
    recipientName: "",
    recipientNickname: "",
    senderName: "",
    signatureStyle: "Forever Yours,",
    memories: "",
  });

  async function handleGenerate() {
    try {
      setLoading(true);
      setErrorMessage("");

      const result = await generateLetter({
        senderName: formData.senderName,
        receiverName: formData.recipientName,
        receiverNickname: formData.recipientNickname,
        relation: formData.relationship,
        occasion: formData.occasion,
        tone: formData.tone,
        length: formData.length,
        signatureStyle: formData.signatureStyle,
        memories: formData.memories,
      });

      rememberLetter(result.id);
      navigate(`/letters/${result.id}`, { state: { letter: result } });
    } catch (error) {
      console.error("Failed to generate letter:", error);
      setErrorMessage(
        error.response?.data?.message ||
          "We could not write your letter just now. Please try again."
      );
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />

      <GeneratorLayout>
        <ProgressBar currentStep={currentStep} />

        <div className="mt-12">
          {currentStep === 1 && (
            <RelationshipStep formData={formData} setFormData={setFormData} />
          )}

          {currentStep === 2 && (
            <OccasionStep formData={formData} setFormData={setFormData} />
          )}

          {currentStep === 3 && (
            <WritingStyleStep formData={formData} setFormData={setFormData} />
          )}

          {currentStep === 4 && (
            <LengthStep formData={formData} setFormData={setFormData} />
          )}

          {currentStep === 5 && (
            <RecipientStep formData={formData} setFormData={setFormData} />
          )}

          {currentStep === 6 && (
            <SenderStep formData={formData} setFormData={setFormData} />
          )}

          {currentStep === 7 && (
            <MemoriesStep formData={formData} setFormData={setFormData} />
          )}

          <WizardNavigation
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            formData={formData}
            onGenerate={handleGenerate}
          />

          {errorMessage && (
            <div className="mt-8 p-4 rounded-2xl bg-[#751015]/10 border border-[#751015]/30 text-[#4A0B0F] text-center text-sm font-serif italic backdrop-blur-md">
              ✦ {errorMessage}
            </div>
          )}
        </div>

        <HeartLoader loading={loading} />
      </GeneratorLayout>
    </div>
  );
}

export default GenerateLetters;