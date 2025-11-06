export default function HomePage() {
  return (
    <div className="relative flex items-center justify-center h-screen bg-gray-50">
      {/* 👇 Background Text */}
      <h1 className="absolute text-[8rem] font-sans text-gray-200 select-none z-0">
        Teclusion
      </h1>

      {/* 👇 Foreground Content */}
      <div className="z-10 text-center">
        <h2 className="text-3xl font-semibold text-gray-800">
          Welcome to Teclusion
        </h2>
        <p className="text-gray-600 mt-2">Innovating ideas for the future.</p>
      </div>
    </div>
  );
}
