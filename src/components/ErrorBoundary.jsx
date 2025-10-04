import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Jab error aaye to state update karenge
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Debugging ke liye console me error print karenge
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // Custom fallback UI (ye tu apne hisaab se style kar sakta hai)
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-2">
            Oops! Something went wrong.
          </h1>
          <p className="text-gray-700">
            Please refresh the page or try again later.
          </p>
        </div>
      );
    }

    // Agar koi error nahi to children render karega
    return this.props.children;
  }
}

export default ErrorBoundary;
