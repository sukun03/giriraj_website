import { lazy, Suspense, useEffect, useState } from "react";
import AOS from "aos";
import { Header } from "./components/header-section/header";

let aosInitialized = false;

const Mainsection = lazy(() =>
  import("./components/main-section/Mainsection").then((module) => ({
    default: module.Mainsection,
  })),
);
const EnquiryForm = lazy(() =>
  import("./components/enquity/EnquiryForm").then((module) => ({
    default: module.EnquiryForm,
  })),
);

function App() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  useEffect(() => {
    if (aosInitialized) return;

    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
      easing: "ease-in-out",
      disableMutationObserver: true,
    });
    aosInitialized = true;
  }, []);

  return (
    <div className="max-w-[2000px] w-full justify-self-center flex flex-col gap-20">
      <Header setIsEnquiryOpen={setIsEnquiryOpen} />

      <Suspense fallback={null}>
        <Mainsection />
      </Suspense>

      <div className="flex justify-center">
        <button
          onClick={() => setIsEnquiryOpen(true)}
          className="rounded-full bg-orange-500 px-8 py-3 font-semibold text-white hover:bg-orange-600"
        >
          Send an Enquiry
        </button>
      </div>

      {isEnquiryOpen && (
        <Suspense fallback={null}>
          <EnquiryForm onClose={() => setIsEnquiryOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}

export default App;
