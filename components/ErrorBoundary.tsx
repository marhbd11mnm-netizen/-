import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center text-center p-4" dir="rtl">
          <div className="max-w-md">
             <svg className="w-24 h-24 mx-auto text-red-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">عفوًا، حدث خطأ ما</h1>
            <p className="text-lg text-gray-600 mb-6">
              نحن نعمل على إصلاح المشكلة في أسرع وقت ممكن. لا تقلق، تقدمك التعليمي آمن.
              يرجى محاولة تحديث الصفحة أو العودة لاحقًا.
            </p>
            <p className="text-md text-gray-500">
              إذا استمرت المشكلة، يمكنك التواصل مع فريق الدعم الفني مباشرة:
            </p>
            <a href="tel:01125944784" className="text-2xl font-bold text-blue-600 hover:text-blue-800 transition-colors duration-300 my-2 inline-block">
              01125944784
            </a>
            <div className="mt-6">
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-transform transform hover:scale-105"
              >
                تحديث الصفحة
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
