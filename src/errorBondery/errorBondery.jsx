import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen flex items-center justify-center bg-[#0F0F0F] relative overflow-hidden font-sans">

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-950/20 rounded-full blur-[120px]" />
          
          <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-md">

            <div className="w-16 h-16 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center mb-6 animate-pulse">
              <span className="text-red-500 text-2xl font-bold">!</span>
            </div>

            <h1 className="text-white text-2xl md:text-3xl font-light mb-3">
              Хатогии техникӣ рӯй дод
            </h1>
            
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Компонент боргирӣ нашуд ё дар код хатогӣ ҳаст. Мо аллакай барои ислоҳи он кор карда истодаем.
            </p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-8 py-3.5 bg-transparent border border-[#E8A862] text-[#E8A862] font-bold uppercase text-xs tracking-widest hover:bg-[#E8A862] hover:text-black transition-all duration-300"
            >
              Обновить страницу
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;