import QueryForm from './components/QueryForm';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-4">
          HackRx Intelligent Query System
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Ask questions about insurance policies, legal docs & HR compliance.
        </p>
        <QueryForm />
      </div>
    </div>
  );
}

export default App;