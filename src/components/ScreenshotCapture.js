import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { Camera, Download, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ScreenshotCapture = ({ children }) => {
  const captureRef = useRef(null);
  const [screenshot, setScreenshot] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);

  const handleCaptureScreenshot = async () => {
    if (!captureRef.current) return;

    setIsCapturing(true);
    try {
      const canvas = await html2canvas(captureRef.current, {
        useCORS: true,
        allowTaint: true,
        backgroundColor: null, // Transparent background
      });
      setScreenshot(canvas.toDataURL('image/png'));
    } catch (error) {
      console.error("Error capturing screenshot:", error);
      alert("Failed to capture screenshot. Please try again.");
    } finally {
      setIsCapturing(false);
    }
  };

  const handleDownloadScreenshot = () => {
    if (screenshot) {
      const link = document.createElement('a');
      link.href = screenshot;
      link.download = 'screenshot.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleClosePreview = () => {
    setScreenshot(null);
  };

  return (
    <div className="relative">
      <div ref={captureRef}>
        {children}
      </div>

      <motion.button
        onClick={handleCaptureScreenshot}
        className="fixed bottom-6 right-6 bg-blue-500 text-white p-4 rounded-full shadow-lg hover:bg-blue-600 transition-all duration-300 z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Capture Screenshot"
        disabled={isCapturing}
      >
        {isCapturing ? (
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        ) : (
          <Camera size={24} />
        )}
      </motion.button>

      <AnimatePresence>
        {screenshot && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-[100]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-lg shadow-xl p-6 max-w-3xl w-full relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <button
                onClick={handleClosePreview}
                className="absolute top-3 right-3 bg-gray-200 hover:bg-gray-300 rounded-full p-2 text-gray-700"
                title="Close Preview"
              >
                <X size={20} />
              </button>
              <h3 className="text-xl font-bold mb-4 text-gray-800">Screenshot Preview</h3>
              <div className="max-h-[70vh] overflow-auto border border-gray-200 rounded-md">
                <img src={screenshot} alt="Screenshot Preview" className="w-full h-auto block" />
              </div>
              <div className="flex justify-end mt-4">
                <button
                  onClick={handleDownloadScreenshot}
                  className="bg-green-500 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-green-600 transition-colors"
                >
                  <Download size={20} />
                  Download
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ScreenshotCapture;