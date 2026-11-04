import { useState } from "react";
import { Header } from "./components/header-section/header";
import { Mainsection } from "./components/main-section/Mainsection";
import { EnquiryForm } from "./components/enquity/EnquiryForm";

function App() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  return (
    <div className="max-w-[2000px] w-full justify-self-center flex flex-col gap-20">
      <Header setIsEnquiryOpen={setIsEnquiryOpen} />

      <Mainsection />

      <div className="flex justify-center">
        <button
          onClick={() => setIsEnquiryOpen(true)}
          className="rounded-full bg-orange-500 px-8 py-3 font-semibold text-white hover:bg-orange-600"
        >
          Send an Enquiry
        </button>
      </div>

      {isEnquiryOpen && <EnquiryForm onClose={() => setIsEnquiryOpen(false)} />}
    </div>
  );
}

export default App;
